import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, ManyToOne, OneToMany, ManyToMany, JoinTable, JoinColumn, OneToOne, BeforeInsert, BeforeUpdate } from 'typeorm';
import * as bcrypt from 'bcryptjs';

import { Active } from '../../enums/active.enum';

import { Order } from '../order/order.model';
import { Product } from '../product/product.model';
import { UserRoles } from './user_roles.model';
import { Role } from './role.model';
import { UserOTP } from './user_otps.model';
import { MyProfile } from '../my-profile/my_profile.model';
import { Notification } from '../notification/notification.model';
import { UserLog } from './user_log.model';
import { Telegram } from './telegram.model';

@Entity('users')
export class User {

    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'varchar', length: 200, nullable: true, default: 'static/avatar.png' })
    avatar: string;

    @Column({ type: 'varchar', length: 50 })
    name: string;

    @Column({ type: 'varchar', length: 100, nullable: true })
    email: string;

    @Column({ type: 'varchar', length: 100 })
    phone: string;

    @Column({ type: 'varchar', length: 100 })
    password: string;

    @Column({ type: 'varchar', length: 50, nullable: true })
    group: string;

    @Column({ name: 'is_active', type: 'integer', default: Active.Active })
    isActive: Active;

    @Column({ name: 'creator_id', type: 'integer', nullable: true })
    creatorId: number;

    @Column({ name: 'updater_id', type: 'integer', nullable: true })
    updaterId: number;

    @Column({ name: 'last_login', type: 'timestamp', nullable: true, default: () => 'CURRENT_TIMESTAMP' })
    lastLogin: Date;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at' })
    updatedAt: Date;

    @DeleteDateColumn({ name: 'deleted_at' })
    deletedAt: Date;

    @ManyToOne(() => User, (user) => user.createdUsers)
    @JoinColumn({ name: 'creator_id' })
    creator: User;

    @ManyToOne(() => User, (user) => user.updatedUsers)
    @JoinColumn({ name: 'updater_id' })
    updater: User;

    @OneToMany(() => User, (user) => user.creator)
    createdUsers: User[];

    @OneToMany(() => User, (user) => user.updater)
    updatedUsers: User[];

    @OneToMany(() => UserRoles, (userRole) => userRole.user)
    userRoles: UserRoles[];

    @OneToMany(() => Order, (order) => order.cashier)
    orders: Order[];

    @OneToMany(() => Product, (product) => product.creator)
    create_pos: Product[];

    @OneToMany(() => UserOTP, (otp) => otp.user)
    otps: UserOTP[];

    @OneToMany(() => Notification, (notification) => notification.user)
    notifications: Notification[];

    @OneToMany(() => UserLog, (log: UserLog) => log.user)
    logs: UserLog[];

    @OneToOne(() => Telegram, (telegram: Telegram) => telegram.user)
    telegram: Telegram;

    @OneToMany(() => MyProfile, (profile) => profile.user)
    profiles: MyProfile[];

    @ManyToMany(() => Role, (role) => role.users)
    @JoinTable({
        name: 'user_roles_link',
        joinColumn: { name: 'user_id', referencedColumnName: 'id' },
        inverseJoinColumn: { name: 'role_id', referencedColumnName: 'id' }
    })
    roles: Role[];

    @BeforeInsert()
    @BeforeUpdate()
    async hashPassword() {
        if (this.password && !this.password.startsWith('$2a$')) {
            const salt = await bcrypt.genSalt(10);
            this.password = await bcrypt.hash(this.password, salt);
        }
    }
}
