import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { User } from '../user/user.model';
import { OrderDetails } from '../order/order_details.model';
import { ProductType } from './product_type.model';

@Entity('product')
export class Product {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ name: 'type_id' })
    typeId: number;

    @Column({ name: 'creator_id', nullable: true })
    creatorId: number;

    @Column({ type: 'varchar', length: 100, nullable: true })
    code: string;

    @Column({ type: 'varchar', length: 255 })
    name: string;

    @Column({ type: 'varchar', length: 255, nullable: true })
    image: string;

    @Column({ name: 'unit_price', type: 'decimal', precision: 10, scale: 2, default: 0 })
    unitPrice: number;

    @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
    discount: number;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at' })
    updatedAt: Date;

    @ManyToOne(() => ProductType, (type) => type.products)
    @JoinColumn({ name: 'type_id' })
    productType: ProductType;

    @ManyToOne(() => User, (user) => user.create_pos)
    @JoinColumn({ name: 'creator_id' })
    creator: User;

    @OneToMany(() => OrderDetails, (orderDetails) => orderDetails.product)
    orderDetails: OrderDetails[];
}
