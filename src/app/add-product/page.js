"use client";
import postProducts from "@/action/postProducts";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import * as Label from "@radix-ui/react-label";

const addProduct = () => {
  const [state, formhandle] = useActionState(postProducts, {});
  const { pending } = useFormStatus();
  return (
    <>
      <form action={formhandle} className="bg-slate-100 min-h-screen p-8">
        <div className="mx-auto w-fit my-5 rounded-2xl bg-white p-8 px-12 flex flex-col items-center gap-y-8 shadow-lg border border-slate-200">
          <h2 className="text-2xl font-bold text-slate-950">Add Product</h2>

          <div className="w-80">
            <Label.Root htmlFor="title" className="text-slate-700 font-medium">
              Title
            </Label.Root>
            <input
              name="title"
              id="title"
              type="text"
              className="w-full bg-slate-100 rounded-lg outline-0 p-3 border border-slate-200 focus:border-slate-400 transition mt-1"
            />
          </div>

          <div className="w-80">
            <Label.Root htmlFor="price" className="text-slate-700 font-medium">
              Price
            </Label.Root>
            <input
              name="price"
              id="price"
              type="text"
              className="w-full bg-slate-100 rounded-lg outline-0 p-3 border border-slate-200 focus:border-slate-400 transition mt-1"
            />
          </div>

          <div className="w-80">
            <Label.Root htmlFor="image" className="text-slate-700 font-medium">
              Image URL
            </Label.Root>
            <input
              name="image"
              id="image"
              type="text"
              className="w-full bg-slate-100 rounded-lg outline-0 p-3 border border-slate-200 focus:border-slate-400 transition mt-1"
            />
          </div>

          <div className="w-80">
            <Label.Root
              htmlFor="description"
              className="text-slate-700 font-medium"
            >
              Description
            </Label.Root>
            <input
              name="description"
              id="description"
              type="text"
              className="w-full bg-slate-100 rounded-lg outline-0 p-3 border border-slate-200 focus:border-slate-400 transition mt-1"
            />
          </div>

          {state?.error && (
            <span className="text-sm text-red-600 bg-red-50 px-4 py-2 rounded-lg w-full text-center">
              {state.error}
            </span>
          )}

          <button
            type="submit"
            className="p-3 cursor-pointer text-white rounded-lg bg-slate-950 font-semibold hover:bg-slate-800 transition disabled:bg-slate-400 disabled:cursor-not-allowed w-80"
            disabled={pending}
          >
            {pending ? "Submitting..." : "Submit"}
          </button>
        </div>
      </form>
    </>
  );
};

export default addProduct;
