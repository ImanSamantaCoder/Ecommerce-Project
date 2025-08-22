import Product from "../models/Product"
import {NextResponse} from "next/server"
import {createProduct} from "../actions/createProduct"
import {getUser} from "../lib/dal"
import { errors } from "jose"
export const createproduct = async (data)=>{
    let user =await getUser();
    if(user.role!="admin")
    {
        return  {
           errors:{}, message:"access forbidden"
        }

    }
    return await createProduct(data);
}