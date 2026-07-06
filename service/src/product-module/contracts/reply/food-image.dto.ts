import { Exclude, Expose } from 'class-transformer';

@Exclude()
export class FoodImageDto {
  @Expose()
  src: string;
}
