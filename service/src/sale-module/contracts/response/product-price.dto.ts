import { Exclude, Expose } from 'class-transformer';
import { DiscountType } from 'src/sale-module/enums/discount-type.enum';

@Exclude()
export class ProductPriceDto {
  @Expose()
  id: string;

  @Expose()
  salableProductId: string;

  @Expose()
  branchId: string;

  @Expose()
  price: number;

  @Expose()
  discount: number;

  @Expose()
  discountType: DiscountType;

  @Expose()
  stock: number;

  @Expose()
  isActive: boolean;
}
