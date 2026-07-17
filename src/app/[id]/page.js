import fetchParam from "@/action/fetchParam";
import ButtonAddProduct from "@/components/ButtonAddProduct/ButtonAddProduct";
import * as AspectRatio from "@radix-ui/react-aspect-ratio";
import { notFound } from "next/navigation";

const product = async ({ params }) => {
  const { id } = await params;
  const productData = await fetchParam(id);

  if (!productData) {
    notFound();
  }

  return (
    <div className="flex items-center justify-center min-h-screen p-4 bg-slate-100">
      <div className="max-w-lg w-full bg-white rounded-2xl overflow-hidden shadow-xl border border-slate-200">
        <AspectRatio.Root
          ratio={16 / 9}
          className="bg-slate-950 flex items-center justify-center"
        >
          <img
            src={productData.image}
            alt={productData.title}
            className="w-full h-full object-contain p-4"
          />
        </AspectRatio.Root>
        <div className="p-6 space-y-4">
          <h2 className="text-2xl font-bold text-slate-950 truncate">
            {productData.title}
          </h2>
          <p className="text-slate-600 text-sm leading-relaxed line-clamp-3">
            {productData.description}
          </p>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-slate-500 text-xs block font-medium">
                  Price
                </span>
                <span className="text-2xl font-bold text-slate-950">
                  ${productData.price}
                </span>
              </div>
              <ButtonAddProduct id={productData.id} />
            </div>
            <div className="pt-2 border-t border-slate-200">
              <p className="text-xs text-slate-500 mb-1">
                Category:{" "}
                <span className="font-semibold text-slate-950">
                  {productData.category}
                </span>
              </p>
              <p className="text-xs text-slate-500">
                Rating:{" "}
                <span className="font-semibold text-slate-950">
                  {productData.rating?.rate ?? "—"}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default product;
