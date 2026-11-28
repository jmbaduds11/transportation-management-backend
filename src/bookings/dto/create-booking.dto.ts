import { IsInt, IsNotEmpty, IsString } from 'class-validator';

export class CreateBookingDto {
  @IsInt()
  passengerId: number;

  @IsInt()
  tripId: number;

  @IsString()
  @IsNotEmpty()
  seatNumber: string;
}
