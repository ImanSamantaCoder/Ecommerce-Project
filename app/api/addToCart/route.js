import { ObjectId } from "mongodb";
import { getUser } from "../../lib/dal";
import {createCartProduct} from "../../controllers/createCartProduct"
export async function POST(req)
{
   let user =await getUser();
   console.log("cart user",user);
    if(user.role!="user")
    {
        return  new Response(JSON.stringify({
           message:"access forbidden"
        },{status:403}))

    }
    try{
       return await createCartProduct(req,user._id);
    }
    catch(err)
    {
      console.log(err);
       return new Reasponse(JSON.stringify({message:"internal server err"},{status:500}))
    }
}
