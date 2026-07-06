import { Exclude, Expose } from 'class-transformer';

@Exclude()
export class VendorDto {
  @Expose()
  id: string;

  @Expose()
  name: string;

  @Expose()
  description?: string;

  @Expose()
  rating: number;

  @Expose()
  isActive: boolean;
}
