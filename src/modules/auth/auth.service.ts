import { Injectable, UnauthorizedException } from '@nestjs/common';
import { CreateAuthDto } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UsersService,
    private readonly jwtService: JwtService
  ) { }

  async login(createAuthDto: CreateAuthDto) {
    try {
      const user = await this.userService.verifyUser(createAuthDto.email, createAuthDto.password);
      if (!user) {
        throw new UnauthorizedException('Invalid email or password');
      }

      const payloadToSign = { sub: user._id, email: user.email };

      return {
        access_token: this.jwtService.sign(payloadToSign),
      }

    } catch (error) {
      throw error;
    }
  }

  findAll() {
    return `This action returns all auth`;
  }

  findOne(id: number) {
    return `This action returns a #${id} auth`;
  }

  update(id: number, updateAuthDto: UpdateAuthDto) {
    return `This action updates a #${id} auth`;
  }

  remove(id: number) {
    return `This action removes a #${id} auth`;
  }
}
