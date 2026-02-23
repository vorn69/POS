import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { User } from '../user/user.model';
import { OrderDetails } from './order_details.model';
import { Notification } from '../notification/notification.model';

@Entity('order')
export class Order {

    @PrimaryGeneratedColumn()
    id: number;

    @Column({ name: 'cashier_id' })
    cashierId: number;

    @Column({ name: 'receipt_number', type: 'varchar', length: 100, unique: true })
    receiptNumber: string;

    @Column({ name: 'total_price', type: 'decimal', precision: 12, scale: 2, nullable: true })
    totalPrice: number;

    @Column({ name: 'ordered_at', type: 'date', nullable: true, default: () => 'CURRENT_DATE' })
    orderedAt: Date;

    @Column({ type: 'varchar', length: 20, default: 'Web' })
    platform: string;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at' })
    updatedAt: Date;

    @ManyToOne(() => User, (user) => user.orders, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'cashier_id' })
    cashier: User;

    @OneToMany(() => OrderDetails, (orderDetails) => orderDetails.order)
    details: OrderDetails[];

    @OneToMany(() => Notification, (notification) => notification.order)
    notifications: Notification[];
}
