"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const typeorm_1 = require("typeorm");
const dotenv_1 = require("dotenv");
(0, dotenv_1.config)();
const AppDataSource = new typeorm_1.DataSource({
    type: 'postgres',
    host: process.env.DATABASE_HOST || '127.0.0.1',
    port: parseInt(process.env.DATABASE_PORT || '5432', 10),
    username: process.env.DATABASE_USER || 'POSTGRES',
    password: process.env.DATABASE_PASSWORD || '123vorn',
    database: process.env.DATABASE_NAME || 'nest_db',
    synchronize: false,
});
async function run() {
    try {
        console.log(`Connecting to ${process.env.DATABASE_HOST}:${process.env.DATABASE_PORT}...`);
        await AppDataSource.initialize();
        console.log('Connected!');
        await AppDataSource.destroy();
    }
    catch (e) {
        console.error('Failed:', e);
    }
}
run();
//# sourceMappingURL=db-test.js.map