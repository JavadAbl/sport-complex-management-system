// upload.decorators.ts
import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { FastifyRequest } from 'fastify';
import { StoredFile } from '../interceptors/fastify-file-upload.interceptor';

/**
 * Retrieve a single file by field name.
 * If no name is given, returns the first file of the first configured field.
 */
export const UploadedFile = createParamDecorator((fieldName: string | undefined, ctx: ExecutionContext) => {
  const request = ctx.switchToHttp().getRequest<FastifyRequest>();
  if (fieldName) {
    return request[fieldName] ?? null;
  }
  // Default: the generic 'file' shortcut
  return request['file'] ?? null;
});

/**
 * Retrieve an array of files for the given field name.
 * If no name is given, returns all uploaded files from all fields flattened.
 */
export const UploadedFiles = createParamDecorator(
  (fieldName: string | undefined, ctx: ExecutionContext): StoredFile[] => {
    const request = ctx.switchToHttp().getRequest<FastifyRequest>();
    const filesMap = request['uploadedFiles'] as Record<string, StoredFile[]> | undefined;
    if (!filesMap) return [];

    if (fieldName) {
      return filesMap[fieldName] ?? [];
    }
    // Flatten all files from all fields
    return Object.values(filesMap).flat();
  },
);
