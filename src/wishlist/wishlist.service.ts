import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
@Injectable()
export class WishlistService {

    constructor(private dataSource: DataSource) {}

    async toggle(userId: number, productId: number) {
        const checkQuery = `SELECT id FROM wishlist WHERE user_id = ? AND product_id = ? LIMIT 1`;
        const existing = await this.dataSource.query(checkQuery, [userId, productId]);

        if (existing.length > 0) {
            const deleteQuery = `DELETE FROM wishlist WHERE id = ?`;
            await this.dataSource.query(deleteQuery, [existing[0].id]);
            return { message: 'Removed' };
        }

        const insertQuery = `INSERT INTO wishlist (user_id, product_id) VALUES (?, ?)`;
        await this.dataSource.query(insertQuery, [userId, productId]);

        return { message: 'Added' };
    }

async getByUser(userId: number) {
  const query = `
    SELECT 
      w.id AS wishlist_id,
      w.user_id,
      w.product_id,
      p.id,
      p.name,
      p.brand,
      p.actualprice,
      p.offerprice,
      p.stock,
      p.description,
      p.image,
      p.category
    FROM wishlist w
    INNER JOIN products p ON p.id = w.product_id
    WHERE w.user_id = ?
  `;

  return this.dataSource.query(query, [userId]);
}
}
