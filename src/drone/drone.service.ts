import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { droneDto } from './drone.dto';
@Injectable()
export class DroneService {
    constructor(private datasource: DataSource) { }
    createdrone(data: droneDto) {
        const query = `INSERT INTO products (name, brand, actualprice, offerprice, stock, description, image, category) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
        return this.datasource.query(query, [data.name, data.brand, data.actualprice, data.offerprice, data.stock, data.description, data.image, 'drone'])

    }
    getalldrone() {
        const query = 'SELECT * FROM products WHERE category = ?'
        return this.datasource.query(query, ['drone'])
    }

    updatedrone(id: number, data: droneDto) {
        const query = `UPDATE products SET name = ?, brand = ?, actualprice = ?, offerprice = ?, stock = ?, description = ?, image = ? WHERE id = ? AND category = ?`;
        return this.datasource.query(query, [data.name, data.brand, data.actualprice, data.offerprice, data.stock, data.description, data.image, id, 'drone']);
    }
    deletedrone(id: number) {
        const query = `DELETE FROM products WHERE id = ? AND category = ?`;
        return this.datasource.query(query, [id, 'drone']);
    }


}
