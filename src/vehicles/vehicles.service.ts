import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateVehicleDto } from './dto/create-vehicle.dto';
import { UpdateVehicleDto } from './dto/update-vehicle.dto';
import { Vehicle } from './entities/vehicle.entity';

@Injectable()
export class VehiclesService {
  constructor(
    @InjectRepository(Vehicle)
    private readonly vehiclesRepository: Repository<Vehicle>,
  ) {}

  async findAll(page = 1, limit = 10) {
    const [data, total] = await this.vehiclesRepository.findAndCount({
      skip: (page - 1) * limit,
      take: limit,
      order: { vehicleId: 'ASC' },
    });
    return { success: true, total, page, data };
  }

  async findOne(id: number) {
    const vehicle = await this.vehiclesRepository.findOne({ where: { vehicleId: id } });
    if (!vehicle) {
      throw new NotFoundException(`Vehicle with ID ${id} not found.`);
    }
    return { success: true, data: vehicle };
  }

  async create(dto: CreateVehicleDto) {
    const existing = await this.vehiclesRepository.findOne({ where: { plateNumber: dto.plateNumber } });
    if (existing) {
      throw new ConflictException(`Vehicle with plate number ${dto.plateNumber} already exists.`);
    }
    const vehicle = this.vehiclesRepository.create(dto);
    const saved = await this.vehiclesRepository.save(vehicle);
    return { success: true, data: saved };
  }

  async update(id: number, dto: UpdateVehicleDto) {
    const { data: vehicle } = await this.findOne(id);
    Object.assign(vehicle, dto);
    const updated = await this.vehiclesRepository.save(vehicle);
    return { success: true, data: updated };
  }

  async remove(id: number) {
    const { data: vehicle } = await this.findOne(id);
    await this.vehiclesRepository.remove(vehicle);
  }
}
