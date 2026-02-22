import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { RegisterDto } from './register.dto';
@Injectable()
export class RegisterService {
    constructor(private dataSource: DataSource){}
    register(registerDto: RegisterDto) {
        const { email, password } = registerDto;
        const query = `INSERT INTO register (email, password) VALUES (?,?)`;
        return this.dataSource.query(query, [email, password]);
    }
}
