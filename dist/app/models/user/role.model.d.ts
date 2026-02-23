import { User } from './user.model';
export declare class Role {
    id: number;
    name: string;
    slug: string;
    users: User[];
}
