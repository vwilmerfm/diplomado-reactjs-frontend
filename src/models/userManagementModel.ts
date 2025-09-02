import { z } from 'zod';

export const schemaUserManagement = z
    .object({
        username: z.string().min(3, 'El nombre de usuario es obligatorio'),
        password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
        confirmPassword: z.string().min(6, 'La confirmación de contraseña es obligatoria'),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: 'Las contraseñas no coinciden',
        path: ['confirmPassword'],
    });

export type UserManagementFormValues = z.infer<typeof schemaUserManagement>;