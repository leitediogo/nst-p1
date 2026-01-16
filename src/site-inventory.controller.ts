import { Controller, Get, Query } from '@nestjs/common';
import { SiteInventoryService } from './site-inventory.service';
import type { Site } from './site.service';

@Controller('api/site-inventory')
export class SiteInventoryController {
  constructor(private readonly siteInventoryService: SiteInventoryService) {}

  @Get()
  async findAll(
    @Query('cursor') cursor?: string,
    @Query('limit') limit = '20'
  ): Promise<{ data: Site[]; nextCursor?: string }> {
    return this.siteInventoryService.findAll({
      cursor,
      limit: parseInt(limit, 10),
    });
  }
}
