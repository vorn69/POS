import { Order } from './order.model';
import { Product } from '../product/product.model';
export declare class OrderDetails {
    id: number;
    orderId: number;
    productId: number;
    unitPrice: number;
    qty: number;
    createdAt: Date;
    updatedAt: Date;
    order: Order;
    product: Product;
}
