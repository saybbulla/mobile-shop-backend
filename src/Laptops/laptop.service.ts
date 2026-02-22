import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { accessoriesDto } from './laptop.dto';
@Injectable()
export class AccessoriesService {

    constructor(private dataSource: DataSource) {}

    addlaptop(laptop: accessoriesDto) {
        if (!laptop) throw new Error('Laptop data is required');
        const query=`INSERT INTO products (name, brand, actualprice, offerprice, stock, description, image, category) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
        return this.dataSource.query(query,[laptop.name,laptop.brand, laptop.actualprice, laptop.offerprice, laptop.stock, laptop.description, laptop.image, 'laptop']);
     }
     
    getAlllaptop(){
        const query=`SELECT * FROM products WHERE category = ?`;
        return this.dataSource.query(query, ['laptop']);
    }
    updatelaptop(id:number, laptop: accessoriesDto) {
        const query = `UPDATE products SET name = ?, brand = ?, actualprice = ?, offerprice = ?, stock = ?, description = ?, image = ? WHERE id = ? AND category = ?`;
        return this.dataSource.query(query, [laptop.name,laptop.brand, laptop.actualprice, laptop.offerprice, laptop.stock, laptop.description, laptop.image, id, 'laptop']);
    }
    deletelaptop(id:number) {
        const query = `DELETE FROM products WHERE id = ? AND category = ?`;
        return this.dataSource.query(query, [id, 'laptop']);
    }
    }

