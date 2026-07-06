import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
  UseInterceptors,
} from '@nestjs/common';
import { GetManyQuery } from 'src/common/contract/request/get-many-query';
import { UpdateResult } from 'typeorm';
import { FoodProductDto } from '../contracts/reply/food-product.dto';
import { FoodProductService } from '../services/food-product.service';
import { GetManyReply } from 'src/common/contract/reply/get-many-reply';
import { CreateFoodProductDto } from '../contracts/request/create-food-product.dto';
import { FileInterceptor, StoredFile } from 'src/common/interceptors/fastify-file-upload.interceptor';
import { UploadedFiles } from 'src/common/decorators/file-upload.decorator';

@Controller('Products/FoodProduct')
export class FoodProductController {
  constructor(private readonly foodProductService: FoodProductService) {}

  @Get(':id')
  getById(@Param('id') id: number): Promise<FoodProductDto> {
    return this.foodProductService.getDtoById(FoodProductDto, id);
  }

  @Get()
  getMany(@Query() query: GetManyQuery): Promise<GetManyReply<FoodProductDto>> {
    return this.foodProductService.getDtoMany(FoodProductDto, query);
  }

  @Patch()
  update(@Param('id') id: number, @Body() payload: Partial<CreateFoodProductDto>): Promise<UpdateResult> {
    return this.foodProductService.updatePartial(id, payload);
  }

  @UseInterceptors(FileInterceptor({ name: 'photos', maxCount: 5, required: true }))
  @Post('upload-multiple')
  @HttpCode(HttpStatus.CREATED)
  create(@Body() payload: CreateFoodProductDto, @UploadedFiles() images: StoredFile[]) {
    return this.foodProductService.createFood(payload, images);
  }
}
