import { IsArray, IsEnum, IsNotEmpty, IsNumber, IsString, ValidateNested } from 'class-validator';
import { CreateFactorItemDto } from './create-factor-item.dto';
import { CustomerType } from 'src/user-module/enums/customer-types';
import { Type } from 'class-transformer';

export class CreateFactorDto {
  @IsString()
  @IsNotEmpty()
  customerId: string;

  @IsEnum(CustomerType)
  customerType: CustomerType;

  @IsString()
  @IsNotEmpty()
  branchId: string;

  @IsNumber()
  totalPrice: number;

  @IsNumber()
  finalPrice: number;

  @IsArray()
  @ValidateNested({ each: true }) // validates each item in the array
  @Type(() => CreateFactorItemDto) // converts plain objects to CreateFactorItemDto instances
  items: CreateFactorItemDto[];
}
