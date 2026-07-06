// branch.entity.ts
import { BaseEntity } from 'src/common/entity/base.entity';
import { Factor } from 'src/sale-module/entity/factor.entity';
import { Column, Entity, OneToMany } from 'typeorm';

@Entity({ name: 'vendors' })
export class Vendor extends BaseEntity {
  @Column('text')
  name: string;

  @Column('text', { nullable: true })
  description?: string;

  @Column('integer', { default: 0 })
  rating: number;

  @Column('boolean', { name: 'is_active', default: true })
  isActive: boolean;

  @OneToMany(() => Factor, (e) => e.vendor)
  factors: Factor[];
}
