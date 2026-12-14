import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { AppService } from './app.service.js';
import { AuthGuard } from './modules/auth/presentation/guards/auth.guard.js';
import type { AuthenticatedUser } from './modules/auth/domain/authenticated-user.js';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('auth/me')
  @UseGuards(AuthGuard)
  getCurrentUser(@Req() request: { user: AuthenticatedUser }) {
    return {
      success: true,
      message: 'Authenticated successfully',
      data: request.user,
    };
  }
}