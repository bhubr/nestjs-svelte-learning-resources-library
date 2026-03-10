import ms from 'ms';

interface JwtConstants {
  secret: string;
  lifetime: number;
}

export const jwtConstants: JwtConstants = {
  secret: process.env.JWT_SECRET ?? 'secret',
  lifetime: ms('2h'),
};
