import {
  Controller,
  Body,
  Get,
  Post,
  Request,
  Res,
  UseGuards,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthGuard } from './auth.guard';
import type { SignInDto, SignUpDto } from './dtos';
import { jwtConstants } from './jwt-constants';

interface CookieOptions {
  httpOnly: boolean;
  secure: boolean;
  maxAge: number;
}

interface ResponseWithCookie extends Response {
  cookie: (key: string, value: string, options: Partial<CookieOptions>) => void;
}

@Controller('api/auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signin')
  async signIn(
    @Body() signInDto: SignInDto,
    @Res({ passthrough: true }) response: ResponseWithCookie,
  ): Promise<void> {
    const { email, password } = signInDto;
    const jwt = await this.authService.signIn(email, password);
    response.cookie('jwt', jwt, {
      httpOnly: true,
      // TODO: search how this plays with SvelteKit's "middleman" server,
      // which probably queries our NestJS backend through simple HTTP
      secure: process.env.NODE_ENV === 'production',
      maxAge: jwtConstants.lifetime,
    });
  }

  @Post('signup')
  async signUp(@Body() signUpDto: SignUpDto): Promise<{ id: string }> {
    const { email, password, role } = signUpDto;
    const user = await this.authService.signUp(email, password, role);
    // TODO: Return the created user's ID
    return { id: user.id };
  }

  @UseGuards(AuthGuard)
  @Get('me')
  getProfile(@Request() req) {
    return req.user;
  }
}
