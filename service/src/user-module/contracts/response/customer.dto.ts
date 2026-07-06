import { Exclude, Expose } from 'class-transformer';

@Exclude()
export class CustomerDto {
  @Expose()
  id: string;

  @Expose()
  nationalCode: string;

  @Expose()
  mobile: string;

  @Expose()
  firstName: string;

  @Expose()
  lastName: string;
}
