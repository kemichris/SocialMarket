import { z } from 'zod';

export const registerSchema = z.object({

    username: z
        .string()
        .trim()
        .min(4, { message: 'User name  is required' }),

    email: z
        .email({ error: 'Invalid email address' })
        .trim()
        .toLowerCase(),

    password: z
        .string()
        .min(8, 'Password must be at least 8 characters.')
        .regex(/[A-Z]/, 'Password must contain at least one uppercase letter.')
        .regex(/[a-z]/, 'Password must contain at least one lowercase letter.')
        .regex(/[0-9]/, 'Password must contain at least one number.')
        .regex(
            /[!@#$%^&*(),.?":{}|<>_\-+=\[\];'`~\\]/,
            'Password must contain at least one special character.'
        )
});

export const loginSchema = z.object({
    email: z
        .email({ error: 'Invalid email address' })
        .trim()
        .toLowerCase(),

    password: z.string().min(1, 'Password is required.')
});

export const verifyEmailSchema = z.object({
    email: z
        .email({ error: 'Invalid email address' })
        .trim()
        .toLowerCase(),

    verificationCode: z
        .string()
        .trim()
        .min(1, 'Verification code is required.')
});

export const resendVerificationCodeSchema = z.object({
    email: z
        .email({ error: 'Invalid email address' })
        .trim()
        .toLowerCase()
});

export const forgotPasswordSchema = z.object({
    email: z
        .email({ error: 'Invalid email address' })
        .trim()
        .toLowerCase()
});

export const verifyResetCodeSchema = z.object({
    email: z
        .email({ error: 'Invalid email address' })
        .trim()
        .toLowerCase(),

    code: z.string().trim().min(1, 'Reset code is required.')
});

export const resetPasswordSchema = z.object({
    resetToken: z.string().trim().min(1, 'Reset token is required.'),

    newPassword: z
        .string()
        .min(8, 'Password must be at least 8 characters.')
        .regex(/[A-Z]/, 'Password must contain at least one uppercase letter.')
        .regex(/[a-z]/, 'Password must contain at least one lowercase letter.')
        .regex(/[0-9]/, 'Password must contain at least one number.')
        .regex(
            /[!@#$%^&*(),.?":{}|<>_\-+=\[\];'`~\\]/,
            'Password must contain at least one special character.'
        )
}); 
