import { BadRequestException, Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { CreateMobileDto } from './mobile.dto';

@Injectable()
export class MobileService {

    constructor(private dataSource: DataSource) {}

    createMobile(mobile: CreateMobileDto) {

        const query = `INSERT INTO products (name, brand, actualprice, offerprice, stock, description, image, category) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
        return this.dataSource.query(query, [
            mobile.name ?? '',
            mobile.brand ?? '',
            mobile.actualprice ?? 0,
            mobile.offerprice ?? 0,
            mobile.stock ?? 0,
            mobile.description ?? '',
            mobile.image ?? '',
            'mobile',
        ]);
     }  

     getAllMobiles(){
        const query=`SELECT * FROM products WHERE category = ?`;
        return this.dataSource.query(query, ['mobile']);
     }

     updateMobile(id: number, mobile: CreateMobileDto) {
        const query = `UPDATE products SET name = ?, brand = ?, actualprice = ?, offerprice = ?, stock = ?, description = ?, image = ? WHERE id = ? AND category = ?`;
        return this.dataSource.query(query, [mobile.name ?? '', mobile.brand ?? '', mobile.actualprice ?? 0,mobile.offerprice ?? 0, mobile.stock ?? 0, mobile.description ?? '', mobile.image ?? '', id, 'mobile']);
     }
     deleteMobile(id:number) {
        const query = `DELETE FROM products WHERE id = ? AND category = ?`;
        return this.dataSource.query(query, [id, 'mobile']);
     }

}

