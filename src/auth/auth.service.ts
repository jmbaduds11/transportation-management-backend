import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { Repository } from 'typeorm';
import { Role } from '../common/enums/role.enum';
import { Passenger } from '../passengers/entities/passenger.entity';
import { User } from '../users/entities/user.entity';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
    @InjectRepository(Passenger)
    private readonly passengersRepository: Repository<Passenger>,
    private readonly jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const existingUser = await this.usersRepository.findOne({ where: { email: dto.email } });
    if (existingUser) {
      throw new ConflictException('Email is already registered.');
    }

    const passenger = this.passengersRepository.create({
      firstName: dto.firstName,
      lastName: dto.lastName,
      email: dto.email,
      contactNumber: dto.contactNumber,
    });
    const savedPassenger = await this.passengersRepository.save(passenger);

    const passwordHash = await bcrypt.hash(dto.password, 10);

    const user = this.usersRepository.create({
      email: dto.email,
      passwordHash,
      role: Role.CUSTOMER,
      passengerId: savedPassenger.passengerId,
    });
    const savedUser = await this.usersRepository.save(user);

    return {
      success: true,
      message: 'Passenger account registered successfully.',
      data: {
        userId: savedUser.userId,
        passengerId: savedPassenger.passengerId,
        email: savedUser.email,
        role: savedUser.role,
      },
    };
  }

  async login(dto: LoginDto) {
    const user = await this.usersRepository.findOne({ where: { email: dto.email } });
    if (!user || !user.isActive) {
      throw new UnauthorizedException('Invalid email or password.');
    }

    const isPasswordValid = await bcrypt.compare(dto.password, user.passwordHash);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid email or password.');
    }

    const payload = {
      sub: user.userId,
      email: user.email,
      role: user.role,
      passengerId: user.passengerId,
      driverId: user.driverId,
    };

    return {
      success: true,
      access_token: this.jwtService.sign(payload),
      user: {
        userId: user.userId,
        email: user.email,
        role: user.role,
        passengerId: user.passengerId,
      },
    };
  }
}
