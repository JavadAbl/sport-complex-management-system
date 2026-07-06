import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BundleItem } from './entity/bundle-item.entity';
import { BundleProduct } from './entity/bundle-product.entity';
import { GymProduct } from './entity/gym-product.entity';
import { SalableProduct } from './entity/salable-product.entity';
import { GymProductController } from './controllers/gym-product.controller';
import { SalableProductController } from './controllers/salable-product.controller';
import { GymProductService } from './services/gym-product.service';
import { SalableProductService } from './services/salable-product.service';

@Module({
  imports: [TypeOrmModule.forFeature([SalableProduct, GymProduct, BundleProduct, BundleItem])],
  controllers: [GymProductController, SalableProductController],
  providers: [GymProductService, SalableProductService],
  exports: [SalableProductService],
})
export class ProductModule {}
