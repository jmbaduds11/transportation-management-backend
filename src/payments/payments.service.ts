import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { Payment } from './entities/payment.entity';

@Injectable()
export class PaymentsService {
  constructor(
    @InjectRepository(Payment)
    private readonly paymentsRepository: Repository<Payment>,
  ) {}

  async findAll(page = 1, limit = 10) {
    const [data, total] = await this.paymentsRepository.findAndCount({
      relations: ['booking', 'booking.passenger'],
      skip: (page - 1) * limit,
      take: limit,
      order: { paymentId: 'DESC' },
    });
    return { success: true, total, page, data };
  }

  async create(dto: CreatePaymentDto) {
    const existing = await this.paymentsRepository.findOne({
      where: { bookingId: dto.bookingId },
    });
    if (existing) {
      throw new ConflictException(`Payment for Booking ID ${dto.bookingId} is already recorded.`);
    }
    const payment = this.paymentsRepository.create(dto);
    const saved = await this.paymentsRepository.save(payment);
    return { success: true, data: saved };
  }
}
