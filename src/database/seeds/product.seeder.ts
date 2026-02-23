import { DataSource } from 'typeorm';
import { ProductType } from '../../app/models/product/product_type.model';
import { Product } from '../../app/models/product/product.model';
import { User } from '../../app/models/user/user.model';

export class ProductSeeder {
    public static async seed(dataSource: DataSource) {
        const productTypeRepository = dataSource.getRepository(ProductType);
        const productRepository = dataSource.getRepository(Product);
        const userRepository = dataSource.getRepository(User);

        const admin = await userRepository.findOne({ where: { phone: '012345678' } });

        console.log('--- Seeding Product Types and Products ---');

        const types = [
            { name: 'Food', products: ['Burger', 'Pizza', 'Salad'] },
            { name: 'Drinks', products: ['Coke', 'Water', 'Orange Juice'] },
            { name: 'Coffee', products: ['Latte', 'Cappuccino', 'Americano'] },
            { name: 'Dessert', products: ['Cake', 'Ice Cream', 'Pudding'] },
        ];

        for (const typeData of types) {
            let type = await productTypeRepository.findOne({ where: { name: typeData.name } });
            if (!type) {
                type = productTypeRepository.create({ name: typeData.name });
                await productTypeRepository.save(type);
                console.log(`Product Type "${typeData.name}" created.`);
            }

            for (const productName of typeData.products) {
                const productExists = await productRepository.findOne({ where: { name: productName } });
                if (!productExists) {
                    const product = productRepository.create({
                        name: productName,
                        typeId: type.id,
                        unitPrice: Math.floor(Math.random() * 10) + 1,
                        code: `PROD-${productName.substring(0, 3).toUpperCase()}`,
                        creatorId: admin?.id,
                        discount: 0
                    });
                    await productRepository.save(product);
                    console.log(`Product "${productName}" added to "${typeData.name}".`);
                }
            }
        }
    }
}
