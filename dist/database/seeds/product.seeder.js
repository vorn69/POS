"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductSeeder = void 0;
const product_type_model_1 = require("../../app/models/product/product_type.model");
const product_model_1 = require("../../app/models/product/product.model");
const user_model_1 = require("../../app/models/user/user.model");
class ProductSeeder {
    static async seed(dataSource) {
        const productTypeRepository = dataSource.getRepository(product_type_model_1.ProductType);
        const productRepository = dataSource.getRepository(product_model_1.Product);
        const userRepository = dataSource.getRepository(user_model_1.User);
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
exports.ProductSeeder = ProductSeeder;
//# sourceMappingURL=product.seeder.js.map