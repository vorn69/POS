import { DataSource } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { User } from '../../app/models/user/user.model';
import { Role } from '../../app/models/user/role.model';
import { Active } from '../../app/enums/active.enum';

export class UserSeeder {
    public static async seed(dataSource: DataSource) {
        const userRepository = dataSource.getRepository(User);
        const roleRepository = dataSource.getRepository(Role);

        console.log('--- Seeding Users and Roles ---');

        // 1. Seed Roles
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

        // 2. Seed Admin User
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
                isActive: Active.Active,
                roles: superAdminRole ? [superAdminRole] : [],
            });

            await userRepository.save(admin);
            console.log('Default Admin User "System Admin" created (phone: 012345678, password: password123).');
        }
    }
}
