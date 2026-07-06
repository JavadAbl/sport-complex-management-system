import { Exclude, Expose } from 'class-transformer';

@Exclude()
export class FoodProductDto {
  @Expose()
  id: string;

  @Expose()
  name: string;

  @Expose()
  description?: string;

  @Expose()
  images: string[];

  @Expose()
  isSalable: boolean;
}
