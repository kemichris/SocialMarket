import { db } from '../prisma/db.js';

export const cleanupExpiredRefreshTokens = async () => {
    const now = new Date();

    const deletedCount = await db.orm.public.RefreshToken
        .where((token) => token.expiresAt.lt(now))
        .deleteAndCount();

    return deletedCount;
};
