import { BaseEntity } from 'src/common/entity/base.entity';
import { Factor } from 'src/sale-module/entity/factor.entity';
import { Entity, Column, OneToMany } from 'typeorm';

@Entity({ name: 'members' })
export class Customer extends BaseEntity {
  @Column('text', { name: 'first_name' })
  firstName: string;

  @Column('text', { name: 'last_name' })
  lastName: string;

  @Column('text', { name: 'national_code', unique: true })
  nationalCode: string;

  @Column('text', { name: 'mobile', unique: true })
  mobile: string;

  @Column('integer', { name: 'credit', default: 0 })
  credit?: number;

  @Column('boolean', { name: 'is_active', default: true })
  isActive: boolean;

  @Column({ name: 'registration_date', default: new Date() })
  registrationDate: Date;

  @OneToMany(() => Factor, (e) => e.customer)
  factors: Factor[];
}
