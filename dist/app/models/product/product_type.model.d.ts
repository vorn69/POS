import { Product } from './product.model';
export declare class ProductType {
    id: number;
    name: string;
    image: string;
    createdAt: Date;
    updatedAt: Date;
    products: Product[];
}
