import { Column, Entity, PrimaryGeneratedColumn } from "typeorm"

@Entity('login')
export class LoginEntity {

    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    email: string;

    @Column()
    password: string;
}