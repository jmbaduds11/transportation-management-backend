import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Booking } from '../../bookings/entities/booking.entity';

@Entity('passengers')
export class Passenger {
  @PrimaryGeneratedColumn({ name: 'passenger_id' })
  passengerId: number;

  @Column({ name: 'first_name', length: 50 })
  firstName: string;

  @Column({ name: 'last_name', length: 50 })
  lastName: string;

  @Column({ unique: true, length: 100 })
  email: string;

  @Column({ name: 'contact_number', length: 30 })
  contactNumber: string;

  @OneToMany(() => Booking, (booking) => booking.passenger)
  bookings: Booking[];
}
