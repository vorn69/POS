import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { config } from 'dotenv';
import { User } from '../app/models/user/user.model';
import { Role } from '../app/models/user/role.model';
import { UserRoles } from '../app/models/user/user_roles.model';
import { UserOTP } from '../app/models/user/user_otps.model';
import { UserLog } from '../app/models/user/user_log.model';
import { Telegram } from '../app/models/user/telegram.model';
import { Product } from '../app/models/product/product.model';
import { ProductType } from '../app/models/product/product_type.model';
import { Order } from '../app/models/order/order.model';
import { OrderDetails } from '../app/models/order/order_details.model';
import { MyProfile } from '../app/models/my-profile/my_profile.model';
import { Notification } from '../app/models/notification/notification.model';

import { UserSeeder } from './seeds/user.seeder';
import { ProductSeeder } from './seeds/product.seeder';
import { OrderSeeder } from './seeds/order.seeder';

import { join } from 'path';

// Load .env
config();

const AppDataSource = new DataSource({
    type: 'postgres',
    host: '127.0.0.1', // Force IP to avoid localhost resolution issues
    port: parseInt(process.env.DATABASE_PORT || '9001', 10),
    username: process.env.DATABASE_USER || 'POSTGRES',
    password: process.env.DATABASE_PASSWORD || '123vorn',
    database: process.env.DATABASE_NAME || 'nest_db',
    entities: [
        User, Role, UserRoles, UserOTP, UserLog, Telegram,
        Product, ProductType, Order, OrderDetails, MyProfile, Notification
    ],
    synchronize: false,
});

async function run() {
    try {
        console.log(`--- Connecting to Database (${process.env.DATABASE_HOST || 'localhost'}:${process.env.DATABASE_PORT || '9001'}) ---`);
        await AppDataSource.initialize();
        console.log('Database connected successfully.');

        // Execute Seeders
        await UserSeeder.seed(AppDataSource);
        await ProductSeeder.seed(AppDataSource);
        await OrderSeeder.seed(AppDataSource);

        console.log('\n✅ All seeders executed successfully.');
        await AppDataSource.destroy();
        process.exit(0);
    } catch (error) {
        console.error('\n❌ Seeding failed:');
        console.dir(error, { depth: null });
        if (error instanceof Error) {
            console.error(error.stack);
        }
        process.exit(1);
    }
}

run();
