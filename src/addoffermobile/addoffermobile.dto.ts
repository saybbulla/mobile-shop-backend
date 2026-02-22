import { Column } from "typeorm";


export class addOfferMobileDto{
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

    @Column()
    description:string

    @Column()
    image:string
}