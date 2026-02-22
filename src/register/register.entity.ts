import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('register')

export class RegisterEntity {
    
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    email: string;

    @Column({ select: false })
    password: string;
}