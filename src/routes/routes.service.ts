import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateRouteDto } from './dto/create-route.dto';
import { UpdateRouteDto } from './dto/update-route.dto';
import { RouteEntity } from './entities/route.entity';

@Injectable()
export class RoutesService {
  constructor(
    @InjectRepository(RouteEntity)
    private readonly routesRepository: Repository<RouteEntity>,
  ) {}

  async findAll(page = 1, limit = 10) {
    const [data, total] = await this.routesRepository.findAndCount({
      skip: (page - 1) * limit,
      take: limit,
      order: { routeId: 'ASC' },
    });
    return { success: true, total, page, data };
  }

  async findOne(id: number) {
    const route = await this.routesRepository.findOne({ where: { routeId: id } });
    if (!route) {
      throw new NotFoundException(`Route with ID ${id} not found.`);
    }
    return { success: true, data: route };
  }

  async create(dto: CreateRouteDto) {
    const route = this.routesRepository.create(dto);
    const saved = await this.routesRepository.save(route);
    return { success: true, data: saved };
  }

  async update(id: number, dto: UpdateRouteDto) {
    const { data: route } = await this.findOne(id);
    Object.assign(route, dto);
    const updated = await this.routesRepository.save(route);
    return { success: true, data: updated };
  }

  async remove(id: number) {
    const { data: route } = await this.findOne(id);
    await this.routesRepository.remove(route);
  }
}
