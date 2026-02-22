import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Injectable()
export class DashboardService {
    constructor(private dataSource: DataSource){}

    async getDashboardCounts(){
        const query = `
      SELECT
        SUM(CASE WHEN category = 'mobile' THEN 1 ELSE 0 END) AS mobileCount,
        SUM(CASE WHEN category = 'offermobile' THEN 1 ELSE 0 END) AS offerMobileCount,
        SUM(CASE WHEN category = 'drone' THEN 1 ELSE 0 END) AS droneCount,
        SUM(CASE WHEN category = 'headphones' THEN 1 ELSE 0 END) AS headphoneCount,
        SUM(CASE WHEN category = 'monitor' THEN 1 ELSE 0 END) AS monitorCount,
        SUM(CASE WHEN category = 'perfume' THEN 1 ELSE 0 END) AS perfumeCount,
        SUM(CASE WHEN category = 'smartwatches' THEN 1 ELSE 0 END) AS smartWatchCount,
        SUM(CASE WHEN category = 'gamingconsole' THEN 1 ELSE 0 END) AS gamingConsoleCount,
        SUM(CASE WHEN category = 'laptop' THEN 1 ELSE 0 END) AS laptopCount,
        SUM(CASE WHEN category = 'tablets' THEN 1 ELSE 0 END) AS tabletCount,
        COUNT(*) AS TotalProducts,
        SUM(CASE WHEN stock < 5 THEN 1 ELSE 0 END) AS lowStock
      FROM products
    `;

        return await this.dataSource.query(query);
    }
}
