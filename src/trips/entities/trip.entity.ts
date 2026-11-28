import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { RouteEntity } from '../../routes/entities/route.entity';
import { Vehicle } from '../../vehicles/entities/vehicle.entity';
import { Driver } from '../../drivers/entities/driver.entity';
import { Booking } from '../../bookings/entities/booking.entity';

@Entity('trips')
export class Trip {
  @PrimaryGeneratedColumn({ name: 'trip_id' })
  tripId: number;

  @Column({ name: 'route_id' })
  routeId: number;

  @ManyToOne(() => RouteEntity, (route) => route.trips, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'route_id' })
  route: RouteEntity;

  @Column({ name: 'vehicle_id' })
  vehicleId: number;

  @ManyToOne(() => Vehicle, (vehicle) => vehicle.trips, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'vehicle_id' })
  vehicle: Vehicle;

  @Column({ name: 'driver_id' })
  driverId: number;

  @ManyToOne(() => Driver, (driver) => driver.trips, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'driver_id' })
  driver: Driver;

  @Column({ name: 'departure_time', type: 'datetime' })
  departureTime: Date;

  @Column({ default: 'Scheduled', length: 30 })
  status: string;

  @OneToMany(() => Booking, (booking) => booking.trip)
  bookings: Booking[];
}
