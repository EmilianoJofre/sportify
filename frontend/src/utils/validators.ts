import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Ingresa un email valido"),
  password: z.string().min(8, "La contrasena debe tener al menos 8 caracteres")
});

export const registerSchema = loginSchema.extend({
  first_name: z.string().min(2, "Ingresa un nombre"),
  last_name: z.string().min(2, "Ingresa un apellido"),
  phone: z.string().optional()
});

export const profileSchema = z.object({
  first_name: z.string().min(2),
  last_name: z.string().min(2),
  phone: z.string().optional(),
  email: z.string().email()
});

export type LoginFormValues = z.infer<typeof loginSchema>;
export type RegisterFormValues = z.infer<typeof registerSchema>;
export type ProfileFormValues = z.infer<typeof profileSchema>;
