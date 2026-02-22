import { Injectable,UnauthorizedException } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './login.dto';



@Injectable()
export class LoginService {
    constructor(private dataSource: DataSource,private jwtservice:JwtService){}
    async login(loginDto: LoginDto) {
        const { email, password } = loginDto;
        const isAdminLogin =
            email === 'sayakhil@gmail.com' && password === '7397710704';

        if (isAdminLogin) {
            const payload = {
                id: 0,
                email,
                role: 'admin'
            };
            const token = this.jwtservice.sign(payload);
            return { message: 'Login Successfull', token: token, role: 'admin' };
        }

        const existingUsersEmail=await this.dataSource.query(`SELECT * FROM register WHERE email=? AND password=?`,[email,password])
        if (existingUsersEmail.length===0){
            throw new UnauthorizedException('Invalid credentials');
        }
        const user=existingUsersEmail[0]
        const payload={
            id:user.id,
            email:user.email,
            role:'user'
            }
        const token=this.jwtservice.sign(payload)
        return {message:'Login Successfull',token:token,role:'user',id:payload.id}



        
    }
}
