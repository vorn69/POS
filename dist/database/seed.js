"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const typeorm_1 = require("typeorm");
const dotenv_1 = require("dotenv");
const user_model_1 = require("../app/models/user/user.model");
const role_model_1 = require("../app/models/user/role.model");
const user_roles_model_1 = require("../app/models/user/user_roles.model");
const user_otps_model_1 = require("../app/models/user/user_otps.model");
const user_log_model_1 = require("../app/models/user/user_log.model");
const telegram_model_1 = require("../app/models/user/telegram.model");
const product_model_1 = require("../app/models/product/product.model");
const product_type_model_1 = require("../app/models/product/product_type.model");
const order_model_1 = require("../app/models/order/order.model");
const order_details_model_1 = require("../app/models/order/order_details.model");
const my_profile_model_1 = require("../app/models/my-profile/my_profile.model");
const notification_model_1 = require("../app/models/notification/notification.model");
const user_seeder_1 = require("./seeds/user.seeder");
const product_seeder_1 = require("./seeds/product.seeder");
const order_seeder_1 = require("./seeds/order.seeder");
(0, dotenv_1.config)();
const AppDataSource = new typeorm_1.DataSource({
    type: 'postgres',
    host: '127.0.0.1',
    port: parseInt(process.env.DATABASE_PORT || '9001', 10),
    username: process.env.DATABASE_USER || 'POSTGRES',
    password: process.env.DATABASE_PASSWORD || '123vorn',
    database: process.env.DATABASE_NAME || 'nest_db',
    entities: [
        user_model_1.User, role_model_1.Role, user_roles_model_1.UserRoles, user_otps_model_1.UserOTP, user_log_model_1.UserLog, telegram_model_1.Telegram,
        product_model_1.Product, product_type_model_1.ProductType, order_model_1.Order, order_details_model_1.OrderDetails, my_profile_model_1.MyProfile, notification_model_1.Notification
    ],
    synchronize: false,
});
async function run() {
    try {
        console.log(`--- Connecting to Database (${process.env.DATABASE_HOST || 'localhost'}:${process.env.DATABASE_PORT || '9001'}) ---`);
        await AppDataSource.initialize();
        console.log('Database connected successfully.');
        await user_seeder_1.UserSeeder.seed(AppDataSource);
        await product_seeder_1.ProductSeeder.seed(AppDataSource);
        await order_seeder_1.OrderSeeder.seed(AppDataSource);
        console.log('\n✅ All seeders executed successfully.');
        await AppDataSource.destroy();
        process.exit(0);
    }
    catch (error) {
        console.error('\n❌ Seeding failed:');
        console.dir(error, { depth: null });
        if (error instanceof Error) {
            console.error(error.stack);
        }
        process.exit(1);
    }
}
run();
//# sourceMappingURL=seed.js.map