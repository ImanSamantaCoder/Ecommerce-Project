'use server'
import { NextResponse } from "next/server";
import { createSession } from "../lib/session";
import { SignupFormSchema, FormState,LoginFormSchema } from '@/app/lib/definitions'
import run from '../utils/db';
import bcrypt from 'bcryptjs';
export async function signup(state: FormState, formData: FormData) {
  // Validate form fields
  const validatedFields = SignupFormSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    password: formData.get('password'),
    role:formData.get('role')
  })
 
  // If any form fields are invalid, return early
  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    }
  }
  const { name, email, password,role } = validatedFields.data
  console.log(name,email)
  const hashedPassword = await bcrypt.hash(password, 10)
   
   const db = await run();
   const collectionName = "users";
   const collection = db.collection(collectionName); // await run correctly
   const existingUser = await collection.findOne({ email: email });

   if(existingUser)
   {
      return {
        errors:{"email":"email exists"}
      };
   }
      try{
       const data = await collection.insertOne({
      name,
      email,
      password: hashedPassword,
      role:"user"
       });
      console.log("data:",data);
      const userId = data.insertedId.toString();
      console.log(userId);
      await createSession(userId,role);

       return {
      success: true,
      insertedId: data.insertedId.toString(),
    };
  } catch(err)
  {
     
     return {
      message:err
     }
  }
   }
 
  // Call the provider or db to create a user...


export async function login(state: FormState, formData: FormData) {
  // 1. Validate form fields
  const validatedFields = LoginFormSchema.safeParse({
    email: formData.get('email'),
    password: formData.get('password'),
    role:formData.get('role')
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { email, password,role } = validatedFields.data;

  // 2. Get DB and check if user exists
  try {
    const db = await run();
    const collection = db.collection('users');

    const user = await collection.findOne({ email }); // ✅ Use findOne instead of find

    if (!user) {
      return {
        errors: {
          email: ['User not found'],
        },
      };
    }

    // 3. Compare password
    const passwordMatch = await bcrypt.compare(password, user.password); // ✅ Compare against hashed password in DB

    if (!passwordMatch) {
      return {
        errors: {
          password: ['Incorrect password'],
        },
      };
    }
   console.log(user);
   if(user.role!=role)
   {
     return {
      errors:{
        role:['Incorrect role']
      }
     }
   }
   
    // 4. Create session
    await createSession(user._id.toString(),role);
   
    return {
      success: true,
    };
  } catch (err) {
    return {
      message: 'Something went wrong. Please try again later.',
      error: err,
    };
  }
}
