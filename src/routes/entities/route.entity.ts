import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Trip } from '../../trips/entities/trip.entity';

@Entity('routes')
export class RouteEntity {
  @PrimaryGeneratedColumn({ name: 'route_id' })
  routeId: number;

  @Column({ length: 100 })
  origin: string;

  @Column({ length: 100 })
  destination: string;

  @Column('decimal', { precision: 10, scale: 2, default: 0 })
  distance: number;

  @Column('decimal', { precision: 10, scale: 2 })
  fare: number;

  @OneToMany(() => Trip, (trip) => trip.route)
  trips: Trip[];
}
