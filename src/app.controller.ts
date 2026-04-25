import { Controller, Get, Post, Body } from '@nestjs/common';
import { AppService } from './app.service';
import { Prisma } from '@prisma/client';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Post('users')
  async signupUser(
    @Body() userData: { name?: string; email: string },
  ) {
    return this.appService.createUser(userData);
  }

  @Get('users')
  async getUsers() {
    return this.appService.getUsers();
  }
}
