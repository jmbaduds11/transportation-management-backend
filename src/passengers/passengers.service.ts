import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Role } from '../common/enums/role.enum';
import { UpdatePassengerDto } from './dto/update-passenger.dto';
import { Passenger } from './entities/passenger.entity';

@Injectable()
export class PassengersService {
  constructor(
    @InjectRepository(Passenger)
    private readonly passengersRepository: Repository<Passenger>,
  ) {}

  async findAll() {
    const data = await this.passengersRepository.find();
    return { success: true, data };
  }

  async update(id: number, dto: UpdatePassengerDto, currentUser: any) {
    if (currentUser.role === Role.CUSTOMER && currentUser.passengerId !== id) {
      throw new ForbiddenException('You can only update your own passenger profile.');
    }
    const passenger = await this.passengersRepository.findOne({ where: { passengerId: id } });
    if (!passenger) {
      throw new NotFoundException(`Passenger with ID ${id} not found.`);
    }
    Object.assign(passenger, dto);
    const updated = await this.passengersRepository.save(passenger);
    return { success: true, data: updated };
  }
}
