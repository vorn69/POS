import { Order } from '../order/order.model';
import { User } from '../user/user.model';
export declare class Notification {
    id: number;
    orderId: number;
    userId: number;
    read: boolean;
    createdAt: Date;
    updatedAt: Date;
    order: Order;
    user: User;
}
