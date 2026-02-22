import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { TabletDto } from './tablet.dto';

@Injectable()
export class TabletService {
	constructor(private dataSource: DataSource) {}

	create(data: TabletDto) {
		if (!data) throw new Error('Tablet data is required');
		const query = `INSERT INTO products (name, brand, actualprice, offerprice, stock, description, image, category) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
		return this.dataSource.query(query, [
			data.name,
			data.brand,
			data.actualprice,
			data.offerprice,
			data.stock,
			data.description,
			data.image,
			'tablets',
		]);
	}

	findAll() {
		const query = `SELECT * FROM products WHERE category = ?`;
		return this.dataSource.query(query, ['tablets']);
	}

	findOne(id: number) {
		const query = `SELECT * FROM products WHERE category = ? AND id = ?`;
		return this.dataSource.query(query, ['tablets', id]);
	}

	update(id: number, data: TabletDto) {
		const query = `UPDATE products SET name = ?, brand = ?, actualprice = ?, offerprice = ?, stock = ?, description = ?, image = ? WHERE id = ? AND category = ?`;
		return this.dataSource.query(query, [
			data.name,
			data.brand,
			data.actualprice,
			data.offerprice,
			data.stock,
			data.description,
			data.image,
			id,
			'tablets',
		]);
	}

	remove(id: number) {
		const query = `DELETE FROM products WHERE id = ? AND category = ?`;
		return this.dataSource.query(query, [id, 'tablets']);
	}
}
