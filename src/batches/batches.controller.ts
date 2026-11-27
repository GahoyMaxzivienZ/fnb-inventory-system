import { Body, Controller, Delete, Get, HttpCode, Param, Patch, Post, Query } from '@nestjs/common';
import { BatchesService } from './batches.service';
import { CreateBatchDto } from './dto/create-batch.dto';
import { UpdateBatchDto } from './dto/update-batch.dto';
import { BatchesQueryDto } from './dto/batches-query.dto';
import { UserRole } from '../users/entities/user.entity';
import { Auth, AuthUser, CurrentUser } from '../common/decorators/auth.decorator';
import { ParseId } from '../common/pipes/validation.pipe';

@Controller('batches')
export class BatchesController {
  constructor(private readonly batchesService: BatchesService) {}

  // #24 list, #25 ?expiration=expired, #26 ?expiresWithinDays=7
  @Get()
  @Auth()
  findAll(@Query() query: BatchesQueryDto) {
    return this.batchesService.findAll(query);
  }

  // #28
  @Get(':id')
  @Auth()
  findOne(@Param('id', ParseId) id: number) {
    return this.batchesService.findOne(id);
  }

  // #29 addedByUserId comes from the JWT, not from the request body
  @Post()
  @Auth()
  create(@Body() dto: CreateBatchDto, @CurrentUser() user: AuthUser) {
    return this.batchesService.create(dto, user.userId);
  }

  // #30
  @Patch(':id')
  @Auth()
  update(@Param('id', ParseId) id: number, @Body() dto: UpdateBatchDto) {
    return this.batchesService.update(id, dto);
  }

  // #31
  @Delete(':id')
  @Auth(UserRole.MANAGER, UserRole.ADMIN)
  @HttpCode(204)
  async remove(@Param('id', ParseId) id: number) {
    await this.batchesService.remove(id);
  }
}
