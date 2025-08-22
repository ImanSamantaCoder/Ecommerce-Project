import run from "../../utils/db"
import { NextResponse } from "next/server";
import {createproduct} from "../../controllers/product"
export async function POST(req)
{
    await run();
    // console.log(await req.json());
    const result = await createproduct(await req.json());
    return NextResponse.json(result);
}
export async function GET()
{
    const db = await run();
    // console.log(db);
    const collectionName = "products";
    
    const product=await db.collection(collectionName).find().toArray();
    // console.log(product);
    return NextResponse.json(product);

}