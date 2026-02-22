import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('cart')
export class CartEntity {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  user_id: number;

  @Column()
  product_id: number;

  @Column({ default: 1 })
  quantity: number;
}