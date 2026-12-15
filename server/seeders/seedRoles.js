import { db } from '../prisma/db.js';

export const seedRoles = async () => {
    try {
        const roles = [
            {
                name: 'user',
                description: 'Regular RioSeek user'
            },
            {
                name: 'admin',
                description: 'System administrator'
            }
        ];

        let createdCount = 0;

        for (const role of roles) {
            const existingRole = await db.orm.public.Role
                .where({ name: role.name })
                .first();

            if (!existingRole) {
                await db.orm.public.Role.create(role);
                createdCount++;
            }
        }

        if (createdCount > 0) {
            console.log(`${createdCount} role(s) seeded successfully.`);
        } else {
            console.log('Roles are already up to date.');
        }

    } catch (error) {
        console.error('Role Seeder Error:', error.message);
        throw error;
    }
};