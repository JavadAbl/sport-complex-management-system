import { Entity, Column, ManyToOne, JoinColumn, RelationId } from 'typeorm';
import { Factor } from './factor.entity';
import { ProductPrice } from './product-price.entity';
import { BaseEntity } from 'src/common/entity/base.entity';

@Entity('factor_item')
export class FactorItem extends BaseEntity {
  @ManyToOne(() => Factor, (en) => en.items, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'factor_id' })
  factor: Factor;

  @RelationId((factor: FactorItem) => factor.factor)
  factorId: string;

  @ManyToOne(() => ProductPrice, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'product_price_id' })
  productPrice: ProductPrice;

  @RelationId((factor: FactorItem) => factor.productPrice)
  productPriceId: string;

  @Column({ name: 'count', default: 1 })
  count: number;
}
