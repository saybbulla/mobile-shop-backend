import { Column } from "typeorm";


export class LoginDto {
    @Column()
    email: string;

    @Column()
    password: string;
}