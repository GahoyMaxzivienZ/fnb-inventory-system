import { Body, Controller, Delete, Get, HttpCode, Param, Post, Query } from '@nestjs/common';
import { ExpirationAlertsService } from './expiration-alerts.service';
import { CreateExpirationAlertDto } from './dto/create-expiration-alert.dto';
import { AlertsQueryDto } from './dto/alerts-query.dto';
import { UserRole } from '../users/entities/user.entity';
import { Auth } from '../common/decorators/auth.decorator';
import { ParseId } from '../common/pipes/validation.pipe';

@Controller('expiration-alerts')
export class ExpirationAlertsController {
  constructor(private readonly alertsService: ExpirationAlertsService) {}

  // #32
  @Get()
  @Auth()
  findAll(@Query() query: AlertsQueryDto) {
    return this.alertsService.findAll(query);
  }

  // #33
  @Get(':id')
  @Auth()
  findOne(@Param('id', ParseId) id: number) {
    return this.alertsService.findOne(id);
  }

  // #34
  @Post()
  @Auth(UserRole.MANAGER, UserRole.ADMIN)
  create(@Body() dto: CreateExpirationAlertDto) {
    return this.alertsService.create(dto);
  }

  // #35
  @Delete(':id')
  @Auth(UserRole.ADMIN)
  @HttpCode(204)
  async remove(@Param('id', ParseId) id: number) {
    await this.alertsService.remove(id);
  }
}
