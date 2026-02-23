import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { User } from '../user/user.model';

@Entity('my_profile')
export class MyProfile {

    @PrimaryGeneratedColumn()
    id: number;

    @Column({ name: 'creator_id', nullable: true })
    creatorId: number;

    @Column({ type: 'varchar', length: 255 })
    title: string;

    @Column({ name: 'first_name', type: 'varchar', length: 255 })
    firstName: string;

    @Column({ name: 'last_name', type: 'varchar', length: 255 })
    lastName: string;

    @Column({ type: 'varchar', length: 20, nullable: true })
    phone: string;

    @Column({ type: 'varchar', length: 255, nullable: true })
    school: string;

    @Column({ type: 'integer', nullable: true })
    year: number;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at' })
    updatedAt: Date;

    @ManyToOne(() => User, (user) => user.profiles, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'creator_id' })
    user: User;
}
