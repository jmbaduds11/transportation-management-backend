import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Trip } from '../../trips/entities/trip.entity';

@Entity('vehicles')
export class Vehicle {
  @PrimaryGeneratedColumn({ name: 'vehicle_id' })
  vehicleId: number;

  @Column({ name: 'plate_number', unique: true, length: 20 })
  plateNumber: string;

  @Column({ name: 'vehicle_type', length: 30 })
  vehicleType: string;

  @Column('int')
  capacity: number;

  @Column({ default: 'Available', length: 30 })
  status: string;

  @OneToMany(() => Trip, (trip) => trip.vehicle)
  trips: Trip[];
}
