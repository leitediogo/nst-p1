import { Injectable } from '@nestjs/common';
import { DatabaseService } from './database/database.service';
import type { Site } from './site.service';

@Injectable()
export class SiteInventoryService {
  constructor(private readonly db: DatabaseService) {}

  async findAll(params: { cursor?: string; limit: number }): Promise<{ data: Site[]; nextCursor?: string }> {
    const { cursor, limit } = params;

    let query = this.db.getConnection()
      .select('*')
      .from('sites')
      .orderBy('site_id')
      .limit(limit + 1); // Fetch one extra to check for next page

    if (cursor) {
      query = query.where('site_id', '>', cursor);
    }

    const result = await query;
    const hasNext = result.length > limit;
    const data = hasNext ? result.slice(0, limit) : result;
    const nextCursor = hasNext ? data[data.length - 1].site_id : undefined;

    return { data, nextCursor };
  }
}
