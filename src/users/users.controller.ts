import { Body, Controller, Delete, Get, HttpCode, Param, Patch, Post, Query } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UsersQueryDto } from './dto/users-query.dto';
import { UserRole } from './entities/user.entity';
import { Auth, AuthUser, CurrentUser } from '../common/decorators/auth.decorator';
import { ParseId } from '../common/pipes/validation.pipe';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // #1 Public: register a new account (role is always staff)
  @Post()
  create(@Body() dto: CreateUserDto) {
    return this.usersService.create(dto);
  }

  // #3 The logged-in user. Fixed route: must stay above ":id".
  @Get('me')
  @Auth()
  me(@CurrentUser() user: AuthUser) {
    return this.usersService.findOne(user.userId);
  }

  // #4
  @Get()
  @Auth(UserRole.ADMIN)
  findAll(@Query() query: UsersQueryDto) {
    return this.usersService.findAll(query);
  }

  // #5
  @Get(':id')
  @Auth(UserRole.ADMIN)
  findOne(@Param('id', ParseId) id: number) {
    return this.usersService.findOne(id);
  }

  // #6
  @Patch(':id')
  @Auth(UserRole.ADMIN)
  update(@Param('id', ParseId) id: number, @Body() dto: UpdateUserDto) {
    return this.usersService.update(id, dto);
  }

  // #7
  @Delete(':id')
  @Auth(UserRole.ADMIN)
  @HttpCode(204)
  async remove(@Param('id', ParseId) id: number) {
    await this.usersService.remove(id);
  }
}
