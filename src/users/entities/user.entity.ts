import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Role } from '../../common/enums/role.enum';
import { Passenger } from '../../passengers/entities/passenger.entity';
import { Driver } from '../../drivers/entities/driver.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn({ name: 'user_id' })
  userId: number;

  @Column({ unique: true, length: 100 })
  email: string;

  @Column({ name: 'password_hash', length: 255 })
  passwordHash: string;

  @Column({ type: 'enum', enum: Role, default: Role.CUSTOMER })
  role: Role;

  @Column({ name: 'passenger_id', nullable: true })
  passengerId: number | null;

  @OneToOne(() => Passenger, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'passenger_id' })
  passenger: Passenger;

  @Column({ name: 'driver_id', nullable: true })
  driverId: number | null;

  @OneToOne(() => Driver, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'driver_id' })
  driver: Driver;

  @Column({ name: 'is_active', default: true })
  isActive: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
