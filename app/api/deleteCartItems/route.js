import { NextResponse } from "next/server";
import run from "../../utils/db";
import { getUser } from "../../lib/dal";
export async function DELETE(req)
{
      let user =await getUser();
      const db = await run();
      const collection = db.collection("users")
      await collection.updateOne({_id:user._id,},{ $set: { cart: [] } });
      return NextResponse.json({message:"deleted all cart items"})
      
}