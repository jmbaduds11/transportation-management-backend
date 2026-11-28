import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateDriverDto } from './dto/create-driver.dto';
import { UpdateDriverDto } from './dto/update-driver.dto';
import { Driver } from './entities/driver.entity';

@Injectable()
export class DriversService {
  constructor(
    @InjectRepository(Driver)
    private readonly driversRepository: Repository<Driver>,
  ) {}

  async findAll(page = 1, limit = 10) {
    const [data, total] = await this.driversRepository.findAndCount({
      skip: (page - 1) * limit,
      take: limit,
      order: { driverId: 'ASC' },
    });
    return { success: true, total, page, data };
  }

  async findOne(id: number) {
    const driver = await this.driversRepository.findOne({ where: { driverId: id } });
    if (!driver) {
      throw new NotFoundException(`Driver with ID ${id} not found.`);
    }
    return { success: true, data: driver };
  }

  async create(dto: CreateDriverDto) {
    const existing = await this.driversRepository.findOne({ where: { licenseNumber: dto.licenseNumber } });
    if (existing) {
      throw new ConflictException(`Driver with license number ${dto.licenseNumber} already exists.`);
    }
    const driver = this.driversRepository.create(dto);
    const saved = await this.driversRepository.save(driver);
    return { success: true, data: saved };
  }

  async update(id: number, dto: UpdateDriverDto) {
    const { data: driver } = await this.findOne(id);
    Object.assign(driver, dto);
    const updated = await this.driversRepository.save(driver);
    return { success: true, data: updated };
  }

  async remove(id: number) {
    const { data: driver } = await this.findOne(id);
    await this.driversRepository.remove(driver);
  }
}
