import { User } from '../user/user.model';
import { OrderDetails } from './order_details.model';
import { Notification } from '../notification/notification.model';
export declare class Order {
    id: number;
    cashierId: number;
    receiptNumber: string;
    totalPrice: number;
    orderedAt: Date;
    platform: string;
    createdAt: Date;
    updatedAt: Date;
    cashier: User;
    details: OrderDetails[];
    notifications: Notification[];
}
