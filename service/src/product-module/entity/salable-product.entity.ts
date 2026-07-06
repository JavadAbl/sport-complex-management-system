// salable-product.entity.ts
import { ProductType } from 'src/vendor-module/enums/product-type.enum';
import { BaseEntity } from 'src/common/entity/base.entity';
import { Entity, Column } from 'typeorm';

// ... ProductType enum

@Entity('salable_products')
export class SalableProduct extends BaseEntity {
  @Column('uuid', { name: 'product_id', unique: true })
  productId: string;

  @Column({ type: 'enum', enum: ProductType, name: 'product_type' })
  productType: ProductType;

  @Column('boolean', { name: 'is_active', default: true })
  isActive: boolean;
}
