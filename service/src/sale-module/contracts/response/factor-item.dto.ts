import { Exclude, Expose } from 'class-transformer';

@Exclude()
export class FactorItemDto {
  @Expose()
  id: string;

  @Expose()
  productPriceId: string;

  @Expose()
  count: number;
}
