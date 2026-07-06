import { Body, Controller, HttpCode, HttpStatus, Param, Query } from '@nestjs/common';
import { GetManyQuery } from 'src/common/contract/request/get-many-query';
import { UpdateResult } from 'typeorm';
import { ProductPriceDto } from '../contracts/response/product-price.dto';
import { ProductPriceService } from '../services/product-price.service';
import { SetIsActiveDto } from 'src/common/contract/request/set-is-active.dto';
import { CreateProductPriceDto } from '../contracts/request/create-product-price.dto';
import { GetManyReply } from 'src/common/contract/reply/get-many-reply';

@Controller()
export class ProductPriceController {
  constructor(private readonly service: ProductPriceService) {}

  getById(@Param('id') id: number): Promise<ProductPriceDto> {
    return this.service.getDtoById(ProductPriceDto, id);
  }

  getMany(@Query() query: GetManyQuery): Promise<GetManyReply<ProductPriceDto>> {
    return this.service.getDtoMany(ProductPriceDto, query);
  }

  setIsActive(@Param('id') id: number, @Body() payload: SetIsActiveDto): Promise<UpdateResult> {
    return this.service.updatePartial(id, payload);
  }

  @HttpCode(HttpStatus.CREATED)
  create(@Body() payload: CreateProductPriceDto): Promise<ProductPriceDto> {
    return this.service.createProductPrice(payload);
  }
}
