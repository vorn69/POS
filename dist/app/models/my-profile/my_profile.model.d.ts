import { User } from '../user/user.model';
export declare class MyProfile {
    id: number;
    creatorId: number;
    title: string;
    firstName: string;
    lastName: string;
    phone: string;
    school: string;
    year: number;
    createdAt: Date;
    updatedAt: Date;
    user: User;
}
