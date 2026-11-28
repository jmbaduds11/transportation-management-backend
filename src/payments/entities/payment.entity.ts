import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Booking } from '../../bookings/entities/booking.entity';

@Entity('payments')
export class Payment {
  @PrimaryGeneratedColumn({ name: 'payment_id' })
  paymentId: number;

  @Column({ name: 'booking_id', unique: true })
  bookingId: number;

  @OneToOne(() => Booking, (booking) => booking.payment, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'booking_id' })
  booking: Booking;

  @Column('decimal', { name: 'amount_paid', precision: 10, scale: 2 })
  amountPaid: number;

  @Column({ name: 'payment_method', length: 30 })
  paymentMethod: string;

  @Column({ default: 'Paid', length: 30 })
  status: string;

  @CreateDateColumn({ name: 'payment_date' })
  paymentDate: Date;
}
