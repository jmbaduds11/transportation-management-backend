import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Trip } from '../../trips/entities/trip.entity';

@Entity('drivers')
export class Driver {
  @PrimaryGeneratedColumn({ name: 'driver_id' })
  driverId: number;

  @Column({ name: 'first_name', length: 50 })
  firstName: string;

  @Column({ name: 'last_name', length: 50 })
  lastName: string;

  @Column({ name: 'license_number', unique: true, length: 50 })
  licenseNumber: string;

  @Column({ name: 'contact_number', length: 30 })
  contactNumber: string;

  @Column({ default: 'Active', length: 30 })
  status: string;

  @OneToMany(() => Trip, (trip) => trip.driver)
  trips: Trip[];
}
