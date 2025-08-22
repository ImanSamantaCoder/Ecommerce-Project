import run from "../utils/db"
import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";
export const createCartProduct = async (req:Request,userId)=>{
    const {productId,quantity} = await req.json();
    const qty = quantity && quantity > 0 ? quantity : 1;
    const db = await run();
    const usersCollection = db.collection("users");
    
    const productInCart = await db.collection("users").findOne({
        _id:new ObjectId(userId),
        "cart.productId":new ObjectId(productId)


    });
    if (productInCart) {

      const product = await db.collection("products").findOne({_id:new ObjectId(productId)})
      console.log("one",product);
    await usersCollection.updateOne(
      { _id: new ObjectId(userId), "cart.productId": new ObjectId(productId) },
      { $inc: { "cart.$.quantity": qty } }
    );
    return NextResponse.json({message:"added to cart"})
  } else {
      const product = await db.collection("products").findOne({_id:new ObjectId(productId)})
    await usersCollection.updateOne(
  { _id: new ObjectId(userId) },
  {
    $push: {
      cart: {
        productId: new ObjectId(productId),
        product:product,
        quantity: qty
      }
    } as any // 👈 type cast to satisfy TS
  }
);
    return NextResponse.json({message:"added to cart"})
  }
   

}