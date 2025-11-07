import {z} from 'zod'
// Login Schema
export const loginSchema = z.object({
    email:z.string().email('Invalid Email'),
    password: z.string().min(6,'Password must be at least 6 characters')
})

// Registration Schema
export const registerSchema = z.object({
    email:z.string().email(),
    password:z.string().min(8),
    name: z.string().min(2),
    role: z.enum(['USER','ADMIN','MODERATOR'])
});