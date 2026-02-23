import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { User } from './user.model';

@Entity('users_logs')
export class UserLog {

    @PrimaryGeneratedColumn()
    id: number;

    @Column({ name: 'user_id' })
    userId: number;

    @Column({ type: 'varchar', length: 255 })
    action: string;

    @Column({ type: 'text', nullable: true })
    details: string;

    @Column({ name: 'ip_address', type: 'varchar', length: 50, nullable: true })
    ipAddress: string;

    @Column({ type: 'varchar', length: 255, nullable: true })
    browser: string;

    @Column({ type: 'varchar', length: 255, nullable: true })
    os: string;

    @Column({ type: 'varchar', length: 255, nullable: true })
    platform: string;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    timestamp: Date;

    @ManyToOne(() => User, (user) => user.logs, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'user_id' })
    user: User;
}
