"use server";
import { NextResponse } from "next/server";
import { productFormSchema, productFormState } from "../lib/definitions";
import run from "../utils/db";
import { Collection } from "mongoose";
export async function createProduct(
  data: Record<string, any>
) {
  const validatedFields = productFormSchema.safeParse({
    // title: formData.get("title"),
    // description: formData.get("description"),
    // imagesrc: formData.get("imagesrc"),
    // category: formData.get("category"),
    // price: formData.get("price"),
    ...data
  });
  console.log(data);
  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "",
    };
  }
  const { title, description, imagesrc, category, price } =
    validatedFields.data;
  const db = await run();
  const collectionName = "products";
  const collection = db.collection(collectionName);
  try {
    const data = await collection.insertOne({
      title,
      description,
      imagesrc,
      category,
      price,
    });
    return { errors: {}, message: "product added successfully" };
  } catch (err) {
    return {
      errors: {},
      message: "Database error: " + (err as Error).message,
    };
  }
}
