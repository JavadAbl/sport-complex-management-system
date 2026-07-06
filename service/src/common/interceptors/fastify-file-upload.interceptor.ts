// file-upload.interceptor.ts
import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  BadRequestException,
  mixin,
  Type,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { FastifyRequest } from 'fastify';
import { MultipartFile } from '@fastify/multipart';

// ----- Configuration Types -----
export interface FileFieldConfig {
  /** The form field name */
  name: string;
  /** Maximum number of files for this field (default = 1). Set to >1 for arrays */
  maxCount?: number;
  /** Whether at least one file is required */
  required?: boolean;
  /** Custom filter function, return false to reject the file */
  fileFilter?: (file: MultipartFile) => boolean | Promise<boolean>;
}

// Unified options: either a single field config or an array of field configs
export type FileUploadOptions = FileFieldConfig | FileFieldConfig[];

// ----- Normalize to array -----
function normalizeOptions(options: FileUploadOptions): FileFieldConfig[] {
  return Array.isArray(options) ? options : [options];
}

// ----- Stored file shape -----
export interface StoredFile {
  fieldname: string;
  originalname: string;
  encoding: string;
  mimetype: string;
  buffer: Buffer;
  size: number;
}

// ----- The single interceptor factory -----
export function FileInterceptor(options: FileUploadOptions): Type<NestInterceptor> {
  const fieldsConfig = normalizeOptions(options);

  @Injectable()
  class MixinInterceptor implements NestInterceptor {
    async intercept(context: ExecutionContext, next: CallHandler): Promise<Observable<any>> {
      const request = context.switchToHttp().getRequest<FastifyRequest>();

      // Prepare storage: an object keyed by field name, each value an array
      const filesMap: Record<string, StoredFile[]> = {};
      fieldsConfig.forEach((fc) => {
        filesMap[fc.name] = [];
      });

      try {
        // Iterate all multipart parts
        for await (const part of request.files()) {
          const fieldConfig = fieldsConfig.find((fc) => fc.name === part.fieldname);
          if (!fieldConfig) continue; // ignore unknown fields

          // Check max count
          if (fieldConfig.maxCount && filesMap[fieldConfig.name].length >= fieldConfig.maxCount) {
            continue; // skip if limit reached, or you could throw an error
          }

          // Apply file filter (sync or async)
          if (fieldConfig.fileFilter) {
            const allowed = await fieldConfig.fileFilter(part);
            if (!allowed) continue; // skip disallowed files
          }

          const buffer = await part.toBuffer();
          filesMap[fieldConfig.name].push({
            fieldname: part.fieldname,
            originalname: part.filename,
            encoding: part.encoding,
            mimetype: part.mimetype,
            buffer,
            size: buffer.length,
          });
        }

        // Validate required fields
        fieldsConfig.forEach((fc) => {
          if (fc.required && filesMap[fc.name].length === 0) {
            throw new BadRequestException(`File for field "${fc.name}" is required`);
          }
        });

        // Attach all files to request for decorators
        request['uploadedFiles'] = filesMap;

        // Also provide convenience shortcuts:
        // - For each field, if maxCount <= 1 (or default), set request[fieldName] = first file or null
        fieldsConfig.forEach((fc) => {
          const max = fc.maxCount ?? 1;
          if (max === 1) {
            request[fc.name] = filesMap[fc.name][0] || null;
          } else {
            request[fc.name] = filesMap[fc.name];
          }
        });

        // Add a generic single file accessor (first file of first field) for backward compatibility
        const firstField = fieldsConfig[0];
        //@ts-ignore
        request['file'] = filesMap[firstField.name][0] ?? null;
      } catch (error) {
        if (error instanceof BadRequestException) throw error;
        throw new BadRequestException('Error processing file upload');
      }

      return next.handle();
    }
  }

  return mixin(MixinInterceptor);
}
