import { Controller, Get, Post, Param, Body, Query } from '@nestjs/common';
import { SiteService } from './site.service';
import type { Site } from './site.service';

@Controller('api/site')
export class SiteController {
  constructor(private readonly siteService: SiteService) {}


  @Get()
  async findAll(
    @Query('limit') limit?: string,
    @Query('after') after?: string
  ): Promise<{ data: Site[]; nextCursor?: number; total: number }> {
    // Default limit to 10 if not provided
    const parsedLimit = limit ? parseInt(limit, 10) : 10;
    const parsedAfter = after ? parseInt(after, 10) : undefined;
    return this.siteService.findAllPaginated(parsedLimit, parsedAfter);
  }

  @Post()
  async create(@Body() body: Omit<Site, 'site_id'>): Promise<Site> {
    return this.siteService.create(body);
  }

  @Get(':id')
  async findById(@Param('id') id: string): Promise<Site | undefined> {
    return this.siteService.findById(parseInt(id, 10));
  }
}
