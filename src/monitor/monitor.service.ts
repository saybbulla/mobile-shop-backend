import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { MonitorDto } from './monitor.dto';

@Injectable()
export class MonitorService {
  
    constructor(private dataSource: DataSource) {}

    create(data: MonitorDto) {
        if (!data) throw new Error('Monitor data is required');
        const query = `INSERT INTO products (name, brand, actualprice, offerprice, stock, description, image, category) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
        return this.dataSource.query(query, [data.name, data.brand, data.actualprice, data.offerprice, data.stock, data.description, data.image, 'monitor']);
    }

    findAll() {
        const query = `SELECT * FROM products WHERE category = ?`;
        return this.dataSource.query(query, ['monitor']);
    }

    findOne(id: number) {
        const query = `SELECT * FROM products WHERE category = ? AND id = ?`;
        return this.dataSource.query(query, ['monitor', id]);
    }

    update(id: number, data: MonitorDto) {
        const query = `UPDATE products SET name = ?, brand = ?, actualprice = ?, offerprice = ?, stock = ?, description = ?, image = ? WHERE id = ? AND category = ?`;
        return this.dataSource.query(query, [data.name, data.brand, data.actualprice, data.offerprice, data.stock, data.description, data.image, id, 'monitor']);
    }

    remove(id: number) {
        const query = `DELETE FROM products WHERE id = ? AND category = ?`;
        return this.dataSource.query(query, [id, 'monitor']);
    }
}
