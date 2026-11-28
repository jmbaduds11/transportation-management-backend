import { IsDateString, IsInt, IsOptional, IsString } from 'class-validator';

export class CreateTripDto {
  @IsInt()
  routeId: number;

  @IsInt()
  vehicleId: number;

  @IsInt()
  driverId: number;

  @IsDateString()
  departureTime: string;

  @IsOptional()
  @IsString()
  status?: string;
}
