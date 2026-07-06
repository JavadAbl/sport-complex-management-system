import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from 'src/common/entity/base.entity';
import { FoodProduct } from './food-product.entity';

@Entity('food_images')
export class FoodImage extends BaseEntity {
  @ManyToOne(() => FoodProduct, (e) => e.images, { onDelete: 'CASCADE', nullable: false })
  @JoinColumn({ name: 'food_id' })
  food: FoodProduct;

  @Column('uuid', { name: 'food_id', nullable: false })
  foodId: string;

  @Column('text')
  src: string;
}
