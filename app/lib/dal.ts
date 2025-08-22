import 'server-only'
import { cookies } from 'next/headers'
import { decrypt } from '@/app/lib/session'
import { redirect } from 'next/navigation';
import run from '../utils/db';
import { ObjectId } from 'mongodb'
import { cache } from 'react'

export const verifySession = cache(async () => {
  const cookie = (await cookies()).get('session')?.value
  const session = await decrypt(cookie)
 
  if (!session?.userId) {
    redirect('/login')
  }
 
  return { isAuth: true, userId: session.userId }
})
export const getUser = cache(async ()=>{
   const session = await verifySession();
   if (!session) return null
   try{
      const db = await run();
      const collection = db.collection('users');

    const user = await collection.findOne({ _id:new ObjectId(session.userId)  });
    console.log("user",user);
    return user;
   }catch(error)
   {
     console.log('Failed to fetch user',error)
    return null
   }
})