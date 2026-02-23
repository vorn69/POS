import { User } from './user.model';
export declare class Telegram {
    id: number;
    userId: number;
    firstName: string;
    lastName: string;
    username: string;
    chatId: number;
    isVerify: boolean;
    createdAt: Date;
    updatedAt: Date;
    user: User;
}
