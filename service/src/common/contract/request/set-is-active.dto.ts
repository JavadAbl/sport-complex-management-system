import { IsBoolean } from 'class-validator';

export class SetIsActiveDto {
  @IsBoolean()
  isActive: boolean;
}
