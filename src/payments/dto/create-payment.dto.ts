import { IsInt, IsNotEmpty, IsNumber, IsString, Min } from 'class-validator';

export class CreatePaymentDto {
  @IsInt()
  bookingId: number;

  @IsNumber()
  @Min(1)
  amountPaid: number;

  @IsString()
  @IsNotEmpty()
  paymentMethod: string;
}
