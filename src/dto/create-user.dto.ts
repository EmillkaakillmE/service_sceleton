import { Expose } from 'class-transformer';
import { IsOptional, MaxLength, MinLength } from 'class-validator';

export class CreateUserDto {
  @Expose()
  @IsOptional()
  @MinLength(1)
  @MaxLength(255)
  first_name?: string;

  @Expose()
  @IsOptional()
  @MinLength(1)
  @MaxLength(255)
  middle_name?: string;

  @Expose()
  @IsOptional()
  @MinLength(1)
  @MaxLength(255)
  last_name?: string;
}
