"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserSeeder = void 0;
const bcrypt = __importStar(require("bcryptjs"));
const user_model_1 = require("../../app/models/user/user.model");
const role_model_1 = require("../../app/models/user/role.model");
const active_enum_1 = require("../../app/enums/active.enum");
class UserSeeder {
    static async seed(dataSource) {
        const userRepository = dataSource.getRepository(user_model_1.User);
        const roleRepository = dataSource.getRepository(role_model_1.Role);
        console.log('--- Seeding Users and Roles ---');
        const roles = [
            { name: 'Super Admin', slug: 'super_admin' },
            { name: 'Admin', slug: 'admin' },
            { name: 'User', slug: 'user' },
        ];
        console.log('Checking roles...');
        for (const roleData of roles) {
            let role = await roleRepository.findOne({ where: { slug: roleData.slug } });
            if (!role) {
                role = roleRepository.create(roleData);
                await roleRepository.save(role);
                console.log(`Role "${roleData.name}" created.`);
            }
        }
        const adminPhone = '012345678';
        let admin = await userRepository.findOne({ where: { phone: adminPhone } });
        if (!admin) {
            const superAdminRole = await roleRepository.findOne({ where: { slug: 'super_admin' } });
            const hashedPassword = await bcrypt.hash('password123', 10);
            admin = userRepository.create({
                name: 'System Admin',
                phone: adminPhone,
                email: 'admin@itccyber.com',
                password: hashedPassword,
                isActive: active_enum_1.Active.Active,
                roles: superAdminRole ? [superAdminRole] : [],
            });
            await userRepository.save(admin);
            console.log('Default Admin User "System Admin" created (phone: 012345678, password: password123).');
        }
    }
}
exports.UserSeeder = UserSeeder;
//# sourceMappingURL=user.seeder.js.map