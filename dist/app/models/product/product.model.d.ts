import { User } from '../user/user.model';
import { OrderDetails } from '../order/order_details.model';
import { ProductType } from './product_type.model';
export declare class Product {
    id: number;
    typeId: number;
    creatorId: number;
    code: string;
    name: string;
    image: string;
    unitPrice: number;
    discount: number;
    createdAt: Date;
    updatedAt: Date;
    productType: ProductType;
    creator: User;
    orderDetails: OrderDetails[];
}
