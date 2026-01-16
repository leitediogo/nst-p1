import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SiteController } from './site.controller';
import { SiteService } from './site.service';
import { SiteInventoryController } from './site-inventory.controller';
import { SiteInventoryService } from './site-inventory.service';
import { DatabaseModule } from './database/database.module';

@Module({
  imports: [DatabaseModule],
  controllers: [AppController, SiteController, SiteInventoryController],
  providers: [AppService, SiteService, SiteInventoryService],
})
export class AppModule {}
