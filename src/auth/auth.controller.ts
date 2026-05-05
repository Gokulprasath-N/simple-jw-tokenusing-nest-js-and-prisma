import { Body, Controller, Post, Res, Req, Get } from '@nestjs/common';
import { AuthService } from './auth.service';
import * as express from 'express';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('signup')
  async signup(@Body() dto: any) {
    return this.authService.signup(dto.email, dto.password);
  }

  @Post('login')
  async login(@Body() dto: any, @Res({ passthrough: true }) res: express.Response) {
    const tokens = await this.authService.login(dto.email, dto.password);
    res.cookie('refreshToken', tokens.refreshToken, {
      httpOnly: true,
      secure: false,
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });
    return { accessToken: tokens.accessToken };
  }

  @Post('logout')
  async logout(@Req() req: express.Request, @Res({ passthrough: true }) res: express.Response) {
    // In a real app, you'd get userId from req.user
    res.clearCookie('refreshToken');
    return { message: 'Logged out' };
  }

  @Post('refresh')
  async refresh(@Req() req: express.Request, @Res({ passthrough: true }) res: express.Response) {
    const refreshToken = req.cookies['refreshToken'];
    if (!refreshToken) throw new Error('No refresh token');
    
    // For simplicity in this demo, we'll decode the token manually
    // In production, use Passport RT Strategy
    try {
        const payload = await (this.authService as any).jwtService.verifyAsync(refreshToken, {
            secret: process.env.JWT_REFRESH_SECRET,
        }) as { sub: string, email: string };
        const tokens = await this.authService.refreshTokens(payload.sub, refreshToken);
        res.cookie('refreshToken', tokens.refreshToken, {
            httpOnly: true,
            secure: false,
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });
        return { accessToken: tokens.accessToken };
    } catch (e) {
        throw new Error('Invalid refresh token');
    }

  }
}
