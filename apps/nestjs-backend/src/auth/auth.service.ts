import argon2 from 'argon2';
import * as jose from 'jose';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { User } from 'src/users/user.entity';

@Injectable()
export class AuthService {
  constructor(private usersService: UsersService) {}

  async signIn(email: string, pass: string): Promise<string> {
    const user = await this.usersService.getUserByEmail(email);
    if (!user) {
      throw new UnauthorizedException();
    }
    if (!(await argon2.verify(user.password, pass))) {
      throw new UnauthorizedException();
    }
    const { password: _password, ...result } = user;
    // TODO: Generate a JWT and return it here
    // instead of the user object
    const secret = new TextEncoder().encode(process.env.JWT_SECRET ?? 'secret');
    const jwt = await new jose.SignJWT({
      role: result.role,
    })
      .setProtectedHeader({ alg: 'HS256' })
      .setIssuedAt()
      .setExpirationTime('2h')
      .sign(secret);

    return jwt;
  }

  /**
   * Only select users will have `admin` role, others will have `user` role.
   */
  async signUp(email: string, pass: string, role = 'user'): Promise<User> {
    const hashedPassword = await argon2.hash(pass);
    try {
      return this.usersService.createUser(email, hashedPassword, role);
    } catch (err) {
      if (err instanceof Error && err.message.includes('duplicate key value')) {
        throw new UnauthorizedException('Email already in use');
      }
      throw err;
    }
  }
}
