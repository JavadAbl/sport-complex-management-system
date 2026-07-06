import { IsBoolean, IsEnum, IsInt, IsNotEmpty, IsNumber, IsString, Min } from 'class-validator';
import { DiscountType } from 'src/sale-module/enums/discount-type.enum';

export class CreateProductPriceDto {
  @IsString()
  @IsNotEmpty()
  salableProductId: string;

  @IsString()
  @IsNotEmpty()
  branchId: string;

  @IsNumber()
  price: number;

  @IsNumber()
  discount: number;

  @IsEnum(DiscountType)
  discountType: DiscountType;

  @IsInt()
  @Min(1)
  stock: number;

  @IsBoolean()
  isActive: boolean;
}
