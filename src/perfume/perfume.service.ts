import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { perfumeDto } from './perfume.dto';

@Injectable()
export class PerfumeService {
	constructor(private dataSource: DataSource) {}

	create(data: perfumeDto) {
		if (!data) throw new Error('Perfume data is required');
		const query = `INSERT INTO products (name, brand, actualprice, offerprice, stock, description, image, category) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
		return this.dataSource.query(query, [
			data.name,
			data.brand,
			data.actualprice,
			data.offerprice,
			data.stock,
			data.description,
			data.image,
			'perfume',
		]);
	}

	findAll() {
		const query = `SELECT * FROM products WHERE category = ?`;
		return this.dataSource.query(query, ['perfume']);
	}

	findOne(id: number) {
		const query = `SELECT * FROM products WHERE category = ? AND id = ?`;
		return this.dataSource.query(query, ['perfume', id]);
	}

	update(id: number, data: perfumeDto) {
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
			'perfume',
		]);
	}

	remove(id: number) {
		const query = `DELETE FROM products WHERE id = ? AND category = ?`;
		return this.dataSource.query(query, [id, 'perfume']);
	}
}
