"use server";
import { refresh, revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

const postProducts = async (_, formData) => {
  const title = formData.get("title");
  const description = formData.get("description");
  const image = formData.get("image");
  const price = formData.get("price");

  if (!title && !description && !price && !image) {
    return {
      error: "required",
    };
  } else {
    let response = await fetch("http://localhost:3001/products", {
      cache: "no-store",
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title, description, image, price }),
    }).then(() => {
      revalidatePath("/");
      redirect("/");
    });
  }
};

export default postProducts;
