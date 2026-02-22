import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
import { ManyToOne,JoinColumn } from "typeorm";
import { RegisterEntity } from "src/register/register.entity";
import { ProductEntity } from "src/products/product.entity";

@Entity('wishlist')
export class wishlistEntity {

    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => RegisterEntity)
    @JoinColumn({ name: 'user_id' })
    user_id: RegisterEntity;
    

    @ManyToOne(() => ProductEntity)
    @JoinColumn({ name: 'product_id' })
    product: ProductEntity;

}
