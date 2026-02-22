import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { GamingConsoleDto } from './gamingconsole.dto';
import { GamingconsoleController } from './gamingconsole.controller';
@Injectable()
export class GamingconsoleService {

    constructor(private dataSource: DataSource) {}
    
        addgamingconsole(data: GamingConsoleDto) {
            if (!data) throw new Error('Gaming Console data is required');
            const query=`INSERT INTO products (name, brand, actualprice, offerprice, stock, description, image, category) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
            return this.dataSource.query(query,[data.name, data.brand, data.actualprice,data.offerprice, data.stock, data.description, data.image, 'gamingconsole']);
         }
         
        getallgamingconsole(){
            const query=`SELECT * FROM products WHERE category = ?`;
            return this.dataSource.query(query, ['gamingconsole']);
        }
        updategamingconsole(id:number, data: GamingConsoleDto) {
            const query = `UPDATE products SET name = ?, brand = ?, actualprice = ?, offerprice = ?, stock = ?, description = ?, image = ? WHERE id = ? AND category = ?`;
            return this.dataSource.query(query, [data.name, data.brand, data.actualprice,data.offerprice, data.stock, data.description, data.image, id, 'gamingconsole']);
        }
        deletegamingconsole(id:number) {
            const query = `DELETE FROM products WHERE id = ? AND category = ?`;
            return this.dataSource.query(query, [id, 'gamingconsole']);
        }
}
