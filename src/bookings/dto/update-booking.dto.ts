import { IsOptional, IsString } from 'class-validator';

export class UpdateBookingDto {
  @IsOptional()
  @IsString()
  seatNumber?: string;

  @IsOptional()
  @IsString()
  status?: string;
}
