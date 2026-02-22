import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { SmartwatchDto } from './smartwatches.dto';

@Injectable()
export class SmartwatchesService {
	constructor(private dataSource: DataSource) {}

	create(data: SmartwatchDto) {
		if (!data) throw new Error('Smartwatch data is required');
		const query = `INSERT INTO products (name, brand, actualprice, offerprice, stock, description, image, category) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
		return this.dataSource.query(query, [
			data.name,
			data.brand,
			data.actualprice,
			data.offerprice,
			data.stock,
			data.description,
			data.image,
			'smartwatches',
		]);
	}

	findAll() {
		const query = `SELECT * FROM products WHERE category = ?`;
		return this.dataSource.query(query, ['smartwatches']);
	}

	findOne(id: number) {
		const query = `SELECT * FROM products WHERE category = ? AND id = ?`;
		return this.dataSource.query(query, ['smartwatches', id]);
	}

	update(id: number, data: SmartwatchDto) {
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
			'smartwatches',
		]);
	}

	remove(id: number) {
		const query = `DELETE FROM products WHERE id = ? AND category = ?`;
		return this.dataSource.query(query, [id, 'smartwatches']);
	}
}
