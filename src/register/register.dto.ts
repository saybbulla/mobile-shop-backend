import { Column } from "typeorm";


export class RegisterDto {
    @Column()
    email: string;
    @Column()
    password: string;

}