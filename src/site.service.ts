import { Injectable } from '@nestjs/common';
import { SITES_MOCK_DATA } from './site.mock';
import { DatabaseService } from './database/database.service';

export interface Site {
  id: any;
  site_id: number;
  local_market: string;
  name: string;
  site_type: string;
  meter_id: string;
  meter_type: string;
  city: string;
  address: string;
  postal_code: string;
  region: string;
  vendor: string;
  technology: string;
  type_insights: string;
}

@Injectable()
export class SiteService {
  private sites: Site[] = SITES_MOCK_DATA.map(site => ({
    id: site.site_id,
    ...site
  }));

  constructor(private readonly db: DatabaseService) {}

  async findAll(): Promise<Site[]> {
    const result = await this.db.getConnection().select('*').from('sites');
    return result.map(row => ({
      id: row.site_id,
      site_id: row.site_id,
      local_market: row.local_market,
      name: row.name,
      site_type: row.site_type,
      meter_id: row.meter_id,
      meter_type: row.meter_type,
      city: row.city,
      address: row.address,
      postal_code: row.postal_code,
      region: row.region,
      vendor: row.vendor,
      technology: row.technology,
      type_insights: row.type_insights
    }));
  }

  /**
   * Cursor-based pagination for sites
   * @param limit Number of items to return
   * @param after Cursor (site_id) after which to return results
   */
  async findAllPaginated(limit: number, after?: number): Promise<{ data: Site[]; nextCursor?: number; total: number }> {
    // Get total count
    const totalResult = await this.db.getConnection().count({ count: '*' }).from('sites');
    // MySQL/Knex returns count as string or number, and the key may vary
    let total = 0;
    if (totalResult && totalResult[0]) {
      const val = Object.values(totalResult[0])[0];
      total = typeof val === 'string' ? parseInt(val, 10) : Number(val);
    }

    let query = this.db.getConnection().select('*').from('sites').orderBy('site_id', 'asc').limit(limit + 1);
    if (after !== undefined) {
      query = query.where('site_id', '>', after);
    }
    const result = await query;
    const hasNextPage = result.length > limit;
    const data = result.slice(0, limit).map(row => ({
      id: row.site_id,
      site_id: row.site_id,
      local_market: row.local_market,
      name: row.name,
      site_type: row.site_type,
      meter_id: row.meter_id,
      meter_type: row.meter_type,
      city: row.city,
      address: row.address,
      postal_code: row.postal_code,
      region: row.region,
      vendor: row.vendor,
      technology: row.technology,
      type_insights: row.type_insights
    }));
    const nextCursor = hasNextPage ? data[data.length - 1].site_id : undefined;
    return { data, nextCursor, total };
  }

  async findById(id: number): Promise<Site | undefined> {
    const result = await this.db.getConnection().select('*').from('sites').where('site_id', id);
    if (result.length === 0) return undefined;
    const row = result[0];
    const site: Site = {
      id: row.site_id,
      site_id: row.site_id,
      local_market: row.local_market,
      name: row.name,
      site_type: row.site_type,
      meter_id: row.meter_id,
      meter_type: row.meter_type,
      city: row.city,
      address: row.address,
      postal_code: row.postal_code,
      region: row.region,
      vendor: row.vendor,
      technology: row.technology,
      type_insights: row.type_insights,
    };
    return site;
  }

  async create(siteData: Omit<Site, 'site_id' | 'id'>): Promise<Site> {
    const newSiteId = Math.max(...this.sites.map(s => s.site_id), 0) + 1;
    const newSite: Site = {
      id: newSiteId,
      site_id: newSiteId,
      ...siteData,
    };
    this.sites.push(newSite);
    return newSite;
  }
}
