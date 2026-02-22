import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { HeadphonesDto } from './headphones.dto';

@Injectable()
export class HeadphonesService {
  
    constructor(private dataSource: DataSource) {}

    create(data: HeadphonesDto) {
        if (!data) throw new Error('Headphones data is required');
        const query = `INSERT INTO products (name, brand, actualprice, offerprice, stock, description, image, category) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
        return this.dataSource.query(query, [data.name,data.brand, data.actualprice, data.offerprice, data.stock, data.description, data.image, 'headphones']);
    }

    findAll() {
        const query = `SELECT * FROM products WHERE category = ?`;
        return this.dataSource.query(query, ['headphones']);
    }

    findOne(id: number) {
        const query = `SELECT * FROM products WHERE category = ? AND id = ?`;
        return this.dataSource.query(query, ['headphones', id]);
    }

    update(id: number, data: HeadphonesDto) {
        const query = `UPDATE products SET name = ?, brand = ?, actualprice = ?, offerprice = ?, stock = ?, description = ?, image = ? WHERE id = ? AND category = ?`;
        return this.dataSource.query(query, [data.name,data.brand, data.actualprice, data.offerprice, data.stock, data.description, data.image, id, 'headphones']);
    }

    remove(id: number) {
        const query = `DELETE FROM products WHERE id = ? AND category = ?`;
        return this.dataSource.query(query, [id, 'headphones']);
    }
}
