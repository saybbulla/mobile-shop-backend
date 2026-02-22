import { Entity, PrimaryGeneratedColumn,Column } from "typeorm";

@Entity('drone')

export class droneEntity{

    @PrimaryGeneratedColumn()
    id:number

    @Column()
    name:string

    @Column()
    brand:string

    @Column()
    actualprice:number

    @Column()
    offerprice:number

    @Column()
    stock:number

    @Column({type: 'longtext'})
    description:string

    @Column({type: 'longtext'})
    image:string

}