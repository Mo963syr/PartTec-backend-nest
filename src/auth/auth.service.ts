import { Injectable, BadRequestException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(private usersService: UsersService) {}

  async register(dto: any) {
    const existing = await this.usersService.findByEmail(dto.email);
    if (existing) {
      throw new BadRequestException('Email is already in use');
    }

    if (dto.role === 'seller') {
      if (!dto.companyName) {
        throw new BadRequestException('companyName is required');
      }
      if (!dto.prands || dto.prands.length === 0) {
        throw new BadRequestException('prands are required');
      }
    }

    const hashed = await bcrypt.hash(dto.password, 10);

    const user = await this.usersService.create({
      ...dto,
      password: hashed,
      prands: dto.role === 'seller' ? dto.prands : [],
    });

    return user;
  }

  async login(email: string, password: string) {
    const user = await this.usersService.findByEmail(email);
    if (!user) {
      throw new BadRequestException('User not found');
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new BadRequestException('Invalid credentials');
    }

    return {
      message: 'Sign in successful',
      userId: user._id,
      role: user.role,
    };
  }
}
