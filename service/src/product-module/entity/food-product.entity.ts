// gym-product.entity.ts
import { BaseEntity } from 'src/common/entity/base.entity';
import { Entity, Column, OneToMany } from 'typeorm';
import { FoodImage } from './food-image.entity';

@Entity('gym_products')
export class FoodProduct extends BaseEntity {
  @Column('text')
  name: string;

  @Column('text')
  description?: string;

  @OneToMany(() => FoodImage, (e) => e.food)
  images: FoodImage[];

  @Column('boolean')
  isSalable: boolean;
}
