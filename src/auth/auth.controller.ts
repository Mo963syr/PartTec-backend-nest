import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  async register(@Body() dto: any) {
    const user = await this.authService.register(dto);

    return {
      message: 'User created successfully',
      user: {
        _id: user._id,
        name: user.name,
        companyName: user.companyName,
        phoneNumber: user.phoneNumber,
        email: user.email,
        role: user.role,
        prands: user.prands,
      },
      userId: user._id,
    };
  }

  @Post('login')
  login(@Body() body: any) {
    return this.authService.login(body.email, body.password);
  }
}
