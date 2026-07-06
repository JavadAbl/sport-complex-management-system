import { IsBoolean, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateFoodProductDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsBoolean()
  isSalable: boolean;
}
