import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateFactorItemDto {
  @IsString()
  @IsNotEmpty()
  productPriceId: string;

  @IsNumber()
  count: number;
}
