import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Request,
  UseGuards,
} from '@nestjs/common';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { UpdatePassengerDto } from './dto/update-passenger.dto';
import { PassengersService } from './passengers.service';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('passengers')
export class PassengersController {
  constructor(private readonly passengersService: PassengersService) {}

  @Get()
  @Roles(Role.ADMIN, Role.DISPATCHER)
  findAll() {
    return this.passengersService.findAll();
  }

  @Patch(':id')
  @Roles(Role.CUSTOMER, Role.ADMIN)
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdatePassengerDto,
    @Request() req,
  ) {
    return this.passengersService.update(id, dto, req.user);
  }
}
