import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { DatabaseService } from './database/database.service';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly db: DatabaseService,
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('db-test')
  async testDatabase(): Promise<{ success: boolean; message: string }> {
    try {
      const result = await this.db.ping();
      if (result) {
        return { success: true, message: 'MySQL connection successful!' };
      }
      return { success: false, message: 'MySQL ping failed' };
    } catch (error) {
      return {
        success: false,
        message: `Connection error: ${error.message}`,
      };
    }
  }
}
