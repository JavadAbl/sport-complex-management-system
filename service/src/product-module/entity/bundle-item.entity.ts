// bundle-item.entity.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { BundleProduct } from './bundle-product.entity';

@Entity('bundle_items')
export class BundleItem {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => BundleProduct, (bundleProduct) => bundleProduct.items, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'bundle_id' })
  bundle: BundleProduct;

  @Column('uuid', { name: 'bundle_id', nullable: false })
  bundleId: string;

  @Column('uuid', { name: 'product_id', nullable: false })
  productId: string;

  @Column('integer', { default: 1, nullable: false })
  count: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt?: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt?: Date;
}
