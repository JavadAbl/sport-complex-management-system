// product-price.entity.ts

import { Entity, Column } from 'typeorm';
import { BaseEntity } from 'src/common/entity/base.entity';
import { ProductType } from 'src/product-module/enums/product-type.enum';

@Entity('product_prices')
export class ProductPrice extends BaseEntity {
  @Column('uuid')
  productId: string;

  @Column('uuid')
  productType: ProductType;

  @Column('float')
  price: number;

  @Column('integer')
  stock: number;

  @Column('integer')
  discount: number;

  @Column({ name: 'valid_until', nullable: true })
  validUntil?: Date;

  @Column({ name: 'discount_valid_until', nullable: true })
  discountValidUntil?: Date;

  @Column('boolean', { name: 'is_active', default: true })
  isActive: boolean;
}
