import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { PaymentsService } from './payments.service';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Get()
  @Roles(Role.ADMIN)
  findAll(@Query('page') page = '1', @Query('limit') limit = '10') {
    return this.paymentsService.findAll(+page, +limit);
  }

  @Post()
  @Roles(Role.CUSTOMER, Role.ADMIN)
  create(@Body() dto: CreatePaymentDto) {
    return this.paymentsService.create(dto);
  }
}
