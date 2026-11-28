import {
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Role } from '../common/enums/role.enum';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';
import { Booking } from './entities/booking.entity';

@Injectable()
export class BookingsService {
  constructor(
    @InjectRepository(Booking)
    private readonly bookingsRepository: Repository<Booking>,
  ) {}

  async findAll(currentUser: any, page = 1, limit = 10) {
    const where =
      currentUser.role === Role.CUSTOMER ? { passengerId: currentUser.passengerId } : {};

    const [data, total] = await this.bookingsRepository.findAndCount({
      where,
      relations: ['passenger', 'trip', 'trip.route', 'payment'],
      skip: (page - 1) * limit,
      take: limit,
      order: { bookingId: 'DESC' },
    });
    return { success: true, total, page, data };
  }

  async findOne(id: number, currentUser: any) {
    const booking = await this.bookingsRepository.findOne({
      where: { bookingId: id },
      relations: ['passenger', 'trip', 'trip.route', 'payment'],
    });
    if (!booking) {
      throw new NotFoundException(`Booking with ID ${id} not found.`);
    }
    if (
      currentUser.role === Role.CUSTOMER &&
      booking.passengerId !== currentUser.passengerId
    ) {
      throw new ForbiddenException('You can only view your own bookings.');
    }
    return { success: true, data: booking };
  }

  async create(dto: CreateBookingDto, currentUser: any) {
    if (
      currentUser.role === Role.CUSTOMER &&
      dto.passengerId !== currentUser.passengerId
    ) {
      throw new ForbiddenException('Customers can only book for their own passenger profile.');
    }

    const seatTaken = await this.bookingsRepository.findOne({
      where: { tripId: dto.tripId, seatNumber: dto.seatNumber, status: 'Confirmed' },
    });
    if (seatTaken) {
      throw new ConflictException(`Seat ${dto.seatNumber} is already booked on this trip.`);
    }

    const booking = this.bookingsRepository.create(dto);
    const saved = await this.bookingsRepository.save(booking);
    return { success: true, data: saved };
  }

  async update(id: number, dto: UpdateBookingDto, currentUser: any) {
    const { data: booking } = await this.findOne(id, currentUser);
    Object.assign(booking, dto);
    const updated = await this.bookingsRepository.save(booking);
    return { success: true, data: updated };
  }

  async remove(id: number, currentUser: any) {
    const { data: booking } = await this.findOne(id, currentUser);
    await this.bookingsRepository.remove(booking);
  }
}
