import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { addOfferMobileDto } from './addoffermobile.dto';

@Injectable()
export class AddoffermobileService {
    constructor(private datasource:DataSource){}
    addmobileoffer(data:addOfferMobileDto){
        const query='INSERT INTO products (name, brand, actualprice, offerprice, stock, description, image, category) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
        return this.datasource.query(query,[data.name,data.brand,data.actualprice,data.offerprice,data.stock,data.description,data.image, 'offermobile'])
    }
    getmobilesoffer(){
        const query='SELECT * FROM products WHERE category = ?'
        return this.datasource.query(query, ['offermobile'])
    }
}
