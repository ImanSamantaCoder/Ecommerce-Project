import { NextResponse } from "next/server";
import { getUser } from "../../lib/dal";
export async function GET(req)
{
    console.log("hi iman")
  let user =await getUser();
    if(user.role!="user")
    {
        return  new Response(JSON.stringify({
           message:"user not authenticated"
        },{status:403}))

    }
    console.log("iman the",user);
    const cart = user.cart;
    return NextResponse.json({cart})

}