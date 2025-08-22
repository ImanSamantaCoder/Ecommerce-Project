import {z} from "zod";
export const runtime = 'nodejs'

export const SignupFormSchema = z.object(
    {
        name:z.string().min(2,{message:"name must be atleast two characters long"}).trim(),
        email:z.string().email({message:"Please enter a valid email"}).trim(),
        password: z
    .string()
    .min(8, { message: 'Be at least 8 characters long' })
    .regex(/[a-zA-Z]/, { message: 'Contain at least one letter.' })
    .regex(/[0-9]/, { message: 'Contain at least one number.' })
    .regex(/[^a-zA-Z0-9]/, {
      message: 'Contain at least one special character.',
    })
    .trim(),
    role:z.string()
    }
)

export const LoginFormSchema = z.object({
  email: z
    .string()
    .email({ message: 'Please enter a valid email' })
    .trim(),
    
  password: z
    .string()
    .min(8, { message: 'Password must be at least 8 characters long' })
    .regex(/[a-zA-Z]/, { message: 'Password must contain at least one letter' })
    .regex(/[0-9]/, { message: 'Password must contain at least one number' })
    .regex(/[^a-zA-Z0-9]/, { message: 'Password must contain at least one special character' })
    .trim(),
    role:z.string()
});
export const productFormSchema = z.object(
  {
    title:z.string().min(1,{message:"title must be string"}),
    description:z.string().trim(),
    category:z.string(),
    price:z.string().min(1),
    imagesrc:z.string()
  }
)

export type FormState =
  | {
      errors?: {
        name?: string[]
        email?: string[]
        password?: string[]
        role?:string[]
      }
      message?: string
    }
  | undefined
export type productFormState =
  | {
      errors?: {
        title?: string[]
        description?: string[]
        category?: string[]
        price?:number,
        imagesrc?:string[]
      }
      message?: string
    }
  | undefined

export type SessionPayload = {
  userId: string
  email?: string
  role?: string
  expiresAt?:Date
}

