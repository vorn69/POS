import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from '../user/user.model';

@Entity('user_otps')
export class UserOTP {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => User, (user) => user.otps)
    user: User;
}
