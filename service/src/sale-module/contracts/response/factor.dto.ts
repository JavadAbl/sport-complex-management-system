import { Exclude, Expose } from 'class-transformer';
import { CustomerType } from 'src/user-module/enums/customer-types';
import { FactorItemDto } from './factor-item.dto';

@Exclude()
export class FactorDto {
  @Expose()
  id: string;

  @Expose()
  customerId: string;

  @Expose()
  customerType: CustomerType;

  @Expose()
  totalPrice: number;

  @Expose()
  finalPrice: number;

  @Expose()
  items: FactorItemDto[];
}
