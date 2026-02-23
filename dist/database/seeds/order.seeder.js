"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderSeeder = void 0;
const order_model_1 = require("../../app/models/order/order.model");
const order_details_model_1 = require("../../app/models/order/order_details.model");
const user_model_1 = require("../../app/models/user/user.model");
const product_model_1 = require("../../app/models/product/product.model");
class OrderSeeder {
    static async seed(dataSource) {
        const orderRepository = dataSource.getRepository(order_model_1.Order);
        const orderDetailsRepository = dataSource.getRepository(order_details_model_1.OrderDetails);
        const userRepository = dataSource.getRepository(user_model_1.User);
        const productRepository = dataSource.getRepository(product_model_1.Product);
        console.log('--- Seeding Orders and Order Details ---');
        const cashier = await userRepository.findOne({ where: { phone: '012345678' } });
        const products = await productRepository.find();
        if (cashier && products.length > 0) {
            const orderCount = await orderRepository.count();
            if (orderCount === 0) {
                for (let i = 1; i <= 5; i++) {
                    const order = orderRepository.create({
                        cashierId: cashier.id,
                        receiptNumber: `REC-${Date.now()}-${i}`,
                        platform: 'Web',
                        orderedAt: new Date(),
                    });
                    const savedOrder = await orderRepository.save(order);
                    const selectedProducts = products.sort(() => 0.5 - Math.random()).slice(0, 3);
                    let totalPrice = 0;
                    for (const product of selectedProducts) {
                        const qty = Math.floor(Math.random() * 3) + 1;
                        const subTotal = Number(product.unitPrice) * qty;
                        totalPrice += subTotal;
                        const details = orderDetailsRepository.create({
                            orderId: savedOrder.id,
                            productId: product.id,
                            unitPrice: product.unitPrice,
                            qty: qty
                        });
                        await orderDetailsRepository.save(details);
                    }
                    savedOrder.totalPrice = totalPrice;
                    await orderRepository.save(savedOrder);
                    console.log(`Order ${i} created with total price: ${totalPrice}`);
                }
            }
            else {
                console.log('Orders already exist, skipping...');
            }
        }
        else {
            console.log('Cannot seed orders: Missing cashier or products.');
        }
    }
}
exports.OrderSeeder = OrderSeeder;
//# sourceMappingURL=order.seeder.js.map