import { BaseEntity } from 'src/common/entity/base.entity';
import { Entity, Column, ManyToOne, JoinColumn, OneToMany, RelationId } from 'typeorm';
import { FactorItem } from './factor-item.entity';
import { Vendor } from 'src/user-module/entity/vendor.entity';
import { Customer } from 'src/user-module/entity/customer.entity';

@Entity('factor')
export class Factor extends BaseEntity {
  @ManyToOne(() => Customer, (e) => e.factors)
  @JoinColumn({ name: 'customer_id' })
  customer: Customer;

  @RelationId((factor: Factor) => factor.customer)
  customerId: string;

  @ManyToOne(() => Vendor, (e) => e.factors)
  @JoinColumn({ name: 'vendor_id' })
  vendor: Vendor;

  @RelationId((factor: Factor) => factor.vendor)
  vendorId: string;

  @Column('numeric', { name: 'total_price' })
  totalPrice: number;

  @Column('numeric', { name: 'final_price' })
  finalPrice: number;

  @OneToMany(() => FactorItem, (en) => en.factor)
  items: FactorItem[];
}
