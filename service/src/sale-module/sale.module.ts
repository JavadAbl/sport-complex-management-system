import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Factor } from './entity/factor.entity';
import { FactorItem } from './entity/factor-item.entity';
import { ProductPrice } from './entity/product-price.entity';
import { ProductPriceController } from './controllers/product-price.controller';
import { ProductPriceService } from './services/product-price.service';
import { FactorController } from './controllers/factor.controller';
import { FactorService } from './services/factor.service';
import { ProductModule } from 'src/product-module/product.module';

@Module({
  imports: [TypeOrmModule.forFeature([Factor, FactorItem, ProductPrice]), ProductModule],
  controllers: [ProductPriceController, FactorController],
  providers: [ProductPriceService, FactorService],
  exports: [],
})
export class SaleModule {}
