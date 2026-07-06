import { Injectable } from '@nestjs/common';
import { BaseService } from 'src/common/service/base.service';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProductPrice } from '../entity/product-price.entity';
import { CreateProductPriceDto } from '../contracts/request/create-product-price.dto';
import { ProductPriceDto } from '../contracts/response/product-price.dto';
import { SalableProductService } from 'src/product-module/services/salable-product.service';

@Injectable()
export class ProductPriceService extends BaseService<ProductPrice> {
  constructor(
    @InjectRepository(ProductPrice) rep: Repository<ProductPrice>,
    private readonly salableProductService: SalableProductService,
  ) {
    super(rep, ProductPrice.name);
  }

  async createProductPrice(payload: CreateProductPriceDto): Promise<ProductPriceDto> {
    const { salableProductId } = payload;

    await this.salableProductService.checkExistsById(salableProductId);

    return await this.create(payload);
  }
}
