import { DataSource } from 'typeorm';
import { Order } from '../../app/models/order/order.model';
import { OrderDetails } from '../../app/models/order/order_details.model';
import { User } from '../../app/models/user/user.model';
import { Product } from '../../app/models/product/product.model';

export class OrderSeeder {
    public static async seed(dataSource: DataSource) {
        const orderRepository = dataSource.getRepository(Order);
        const orderDetailsRepository = dataSource.getRepository(OrderDetails);
        const userRepository = dataSource.getRepository(User);
        const productRepository = dataSource.getRepository(Product);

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

                    // Add 2-3 random products to each order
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
            } else {
                console.log('Orders already exist, skipping...');
            }
        } else {
            console.log('Cannot seed orders: Missing cashier or products.');
        }
    }
}
