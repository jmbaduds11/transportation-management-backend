import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateTripDto } from './dto/create-trip.dto';
import { UpdateTripDto } from './dto/update-trip.dto';
import { Trip } from './entities/trip.entity';

@Injectable()
export class TripsService {
  constructor(
    @InjectRepository(Trip)
    private readonly tripsRepository: Repository<Trip>,
  ) {}

  async findAll(status?: string, page = 1, limit = 10) {
    const where = status ? { status } : {};
    const [data, total] = await this.tripsRepository.findAndCount({
      where,
      relations: ['route', 'vehicle', 'driver'],
      skip: (page - 1) * limit,
      take: limit,
      order: { departureTime: 'ASC' },
    });
    return { success: true, total, page, data };
  }

  async findOne(id: number) {
    const trip = await this.tripsRepository.findOne({
      where: { tripId: id },
      relations: ['route', 'vehicle', 'driver'],
    });
    if (!trip) {
      throw new NotFoundException(`Trip with ID ${id} not found.`);
    }
    return { success: true, data: trip };
  }

  async create(dto: CreateTripDto) {
    const trip = this.tripsRepository.create({
      ...dto,
      departureTime: new Date(dto.departureTime),
    });
    const saved = await this.tripsRepository.save(trip);
    return { success: true, data: saved };
  }

  async update(id: number, dto: UpdateTripDto) {
    const { data: trip } = await this.findOne(id);
    Object.assign(trip, dto);
    if (dto.departureTime) {
      trip.departureTime = new Date(dto.departureTime);
    }
    const updated = await this.tripsRepository.save(trip);
    return { success: true, data: updated };
  }

  async remove(id: number) {
    const { data: trip } = await this.findOne(id);
    await this.tripsRepository.remove(trip);
  }
}
