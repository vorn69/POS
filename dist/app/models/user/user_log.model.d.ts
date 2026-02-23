import { User } from './user.model';
export declare class UserLog {
    id: number;
    userId: number;
    action: string;
    details: string;
    ipAddress: string;
    browser: string;
    os: string;
    platform: string;
    timestamp: Date;
    user: User;
}
