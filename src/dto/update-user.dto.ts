import { Expose } from 'class-transformer';
import {
  IsBoolean,
  IsDateString,
  IsOptional,
  MaxDate,
  MaxLength,
  MinDate,
  MinLength,
} from 'class-validator';
import dayjs from 'dayjs';

export class UpdateUserDto {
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
