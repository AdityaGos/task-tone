import {z} from 'zod'

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1, "Required"),
});


export const registerSchema = z.object({
    name: z.string().trim().min(1, 'Required'),
    email: z.string().email('Invalid email address'),
    password: z.string().min(8, "Minimum of 8 character required"),
    confirmPassword: z.string().min(8, "Minimum of 8 character required")
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
});
