import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Passenger } from '../../passengers/entities/passenger.entity';
import { Trip } from '../../trips/entities/trip.entity';
import { Payment } from '../../payments/entities/payment.entity';

@Entity('bookings')
export class Booking {
  @PrimaryGeneratedColumn({ name: 'booking_id' })
  bookingId: number;

  @Column({ name: 'passenger_id' })
  passengerId: number;

  @ManyToOne(() => Passenger, (passenger) => passenger.bookings, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'passenger_id' })
  passenger: Passenger;

  @Column({ name: 'trip_id' })
  tripId: number;

  @ManyToOne(() => Trip, (trip) => trip.bookings, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'trip_id' })
  trip: Trip;

  @Column({ name: 'seat_number', length: 10 })
  seatNumber: string;

  @CreateDateColumn({ name: 'booking_date' })
  bookingDate: Date;

  @Column({ default: 'Confirmed', length: 30 })
  status: string;

  @OneToOne(() => Payment, (payment) => payment.booking)
  payment: Payment;
}
