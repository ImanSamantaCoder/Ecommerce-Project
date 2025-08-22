import { NextResponse } from "next/server";
import run from "../../../utils/db"; // adjust path if needed
import { ObjectId } from "mongodb";
import { getUser } from "@/app/lib/dal";

export async function DELETE(
  request: Request,
  { params }: { params: { slug: string } }
) {
  try {
    const user = await getUser(); // ✅ must await
    const db = await run();
    const { slug } =await params;

    console.log("Deleting productId:", slug);

    // Make sure you’re accessing the right collection
    await db.collection("users").updateOne(
      { _id: new ObjectId(user._id) },
      { $pull: { cart: { productId: new ObjectId(slug) } } }
    );

    return NextResponse.json({ message: `Removed item ${slug} from cart` });
  } catch (error: any) {
    console.error("Delete error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
