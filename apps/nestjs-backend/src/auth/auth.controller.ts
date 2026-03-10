import { Controller, Body, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import type { SignInDto, SignUpDto } from './dtos';

@Controller('api/auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signin')
  async signIn(@Body() signInDto: SignInDto): Promise<{ jwt: string }> {
    const { email, password } = signInDto;
    const jwt = await this.authService.signIn(email, password);
    return { jwt };
  }

  @Post('signup')
  async signUp(@Body() signUpDto: SignUpDto): Promise<{ id: string }> {
    const { email, password, role } = signUpDto;
    const user = await this.authService.signUp(email, password, role);
    // TODO: Return the created user's ID
    return { id: user.id };
  }
}
