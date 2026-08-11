"use client";
import postProducts from "@/action/postProducts";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import * as Label from "@radix-ui/react-label";
import { FiPlusCircle } from "react-icons/fi";

const addProduct = () => {
  const [state, formhandle] = useActionState(postProducts, {});
  const { pending } = useFormStatus();
  return (
    <main className="min-h-screen bg-[#07121d] px-4 py-10 sm:px-6 lg:px-8">
      <form
        action={formhandle}
        className="mx-auto max-w-2xl rounded-lg border border-white/10 bg-[#071a26]/80 p-8 shadow-sm shadow-black/40 backdrop-blur-xl"
      >
        <h2 className="text-xl text-white text-center">Add Product</h2>

        <div className="mt-8 space-y-5">
          <div>
            <Label.Root
              htmlFor="title"
              className="text-[#B1C4D8] text-sm uppercase tracking-[0.24em] text-[#B1C4D8]/90"
            >
              Title
            </Label.Root>
            <input
              name="title"
              id="title"
              type="text"
              placeholder="e.g. Wireless Headphones"
              className="mt-3 w-full bg-[#081d2c] rounded-lg border border-white/10 px-4 py-3 text-sm text-white outline-none transition focus:border-[#0C809E]"
            />
          </div>

          <div>
            <Label.Root
              htmlFor="price"
              className="text-[#B1C4D8] text-sm uppercase tracking-[0.24em] text-[#B1C4D8]/90"
            >
              Price
            </Label.Root>
            <input
              name="price"
              id="price"
              type="text"
              placeholder="0.00"
              className="mt-3 w-full bg-[#081d2c] rounded-lg border border-white/10 px-4 py-3 text-sm text-white outline-none transition focus:border-[#0C809E]"
            />
          </div>

          <div>
            <Label.Root
              htmlFor="image"
              className="text-[#B1C4D8] text-sm uppercase tracking-[0.24em] text-[#B1C4D8]/90"
            >
              Image URL
            </Label.Root>
            <input
              name="image"
              id="image"
              type="text"
              placeholder="https://example.com/image.jpg"
              className="mt-3 w-full bg-[#081d2c] rounded-lg border border-white/10 px-4 py-3 text-sm text-white outline-none transition focus:border-[#0C809E]"
            />
          </div>

          <div>
            <Label.Root
              htmlFor="description"
              className="text-[#B1C4D8] text-sm uppercase tracking-[0.24em] text-[#B1C4D8]/90"
            >
              Description
            </Label.Root>
            <textarea
              name="description"
              id="description"
              rows={4}
              placeholder="Describe the product, features, condition, etc."
              className="mt-3 w-full bg-[#081d2c] rounded-lg border border-white/10 px-4 py-3 text-sm text-white outline-none transition focus:border-[#0C809E] resize-y"
            />
          </div>
        </div>

        {state?.error && (
          <span className="mt-5 block rounded-lg bg-[#4a1a1f]/95 px-4 py-3 text-center text-sm text-red-200">
            {state.error}
          </span>
        )}

        <button
          type="submit"
          className="cursor-pointer mt-6 flex w-full items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-[#E7F3FF] transition duration-200 hover:border-[#0C809E] hover:bg-[#0C809E]/10"
          disabled={pending}
        >
          <FiPlusCircle className="h-4 w-4" />
          {pending ? "Submitting..." : "Submit"}
        </button>
      </form>
    </main>
  );
};

export default addProduct;
