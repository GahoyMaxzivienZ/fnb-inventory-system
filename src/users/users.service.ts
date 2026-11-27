import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { User, UserRole } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UsersQueryDto } from './dto/users-query.dto';
import { conflict, notFound } from '../common/errors';
import { paginated, toSkip } from '../common/utils/pagination';

const SALT_ROUNDS = 10;

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
  ) {}

  // Public registration always creates a "staff" account.
  // Only the seed script passes another role.
  async create(dto: CreateUserDto, role: UserRole = UserRole.STAFF): Promise<User> {
    await this.assertEmailFree(dto.email);
    const user = this.usersRepository.create({
      fullName: dto.fullName,
      email: dto.email,
      password: await bcrypt.hash(dto.password, SALT_ROUNDS),
      role,
    });
    return this.usersRepository.save(user);
  }

  async findAll(query: UsersQueryDto) {
    const { role, page, limit } = query;
    const [data, total] = await this.usersRepository.findAndCount({
      where: role ? { role } : {},
      order: { userId: 'ASC' },
      skip: toSkip(page, limit),
      take: limit,
    });
    return paginated(data, total, page, limit);
  }

  async findOne(id: number): Promise<User> {
    const user = await this.findById(id);
    if (!user) throw notFound('user', id);
    return user;
  }

  findById(id: number): Promise<User | null> {
    return this.usersRepository.findOne({ where: { userId: id } });
  }

  findByEmail(email: string): Promise<User | null> {
    return this.usersRepository.findOne({ where: { email } });
  }

  async update(id: number, dto: UpdateUserDto): Promise<User> {
    const user = await this.findOne(id);
    if (dto.email && dto.email !== user.email) {
      await this.assertEmailFree(dto.email);
    }
    const { password, ...rest } = dto;
    Object.assign(user, rest);
    if (password) {
      user.password = await bcrypt.hash(password, SALT_ROUNDS);
    }
    return this.usersRepository.save(user);
  }

  async remove(id: number): Promise<void> {
    const user = await this.findOne(id);
    await this.usersRepository.remove(user);
  }

  private async assertEmailFree(email: string) {
    if (await this.findByEmail(email)) {
      throw conflict('Email is already registered.', `An account with ${email} already exists.`);
    }
  }
}
