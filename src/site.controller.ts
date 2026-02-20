import { Controller, Get, Post, Param, Body, Query } from '@nestjs/common';
import { SiteService } from './site.service';
import type { Site } from './site.service';

@Controller('api/site')
export class SiteController {
  constructor(private readonly siteService: SiteService) {}


  @Get()
  async findAll(
    @Query('limit') limit?: string,
    @Query('after') after?: string,
    @Query('sortBy') sortBy?: string,
    @Query('sortOrder') sortOrder?: 'asc' | 'desc',
    @Query() query?: Record<string, string>
  ): Promise<{ data: Site[]; nextCursor?: number; total: number }> {
    const parsedLimit = limit ? parseInt(limit, 10) : 25;
    const parsedAfter = after ? parseInt(after, 10) : undefined;
    // Remove known params to get filters
    const { limit: _l, after: _a, sortBy: _sb, sortOrder: _so, ...filters } = query || {};
    return this.siteService.findAllPaginated(
      parsedLimit,
      parsedAfter,
      sortBy || 'site_id',
      sortOrder || 'asc',
      filters
    );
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
