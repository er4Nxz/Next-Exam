import fetchParam from "@/action/fetchParam";
import ButtonAddProduct from "@/components/ButtonAddProduct/ButtonAddProduct";
import * as AspectRatio from "@radix-ui/react-aspect-ratio";
import { notFound } from "next/navigation";
import { FiStar, FiShoppingCart } from "react-icons/fi";

const product = async ({ params }) => {
  const { id } = await params;
  const productData = await fetchParam(id);

  if (!productData) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#07121d] px-4 py-12 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0B1A2B]/95 backdrop-blur-md shadow-2xl shadow-blue-900/20">
          <div className="grid gap-10 lg:grid-cols-2 p-8 lg:p-12">
            <div className="flex items-center justify-center">
              <div className="relative w-full">
                <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0D1D2A] p-6">
                  <AspectRatio.Root ratio={4 / 5} className="bg-[#0D1D2A]">
                    <img
                      src={productData.image}
                      alt={productData.title}
                      className="h-full w-full object-contain"
                    />
                  </AspectRatio.Root>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#A0D4EA]/70">
                  {productData.category}
                </p>
                <h1 className="mt-3 text-4xl font-bold text-white leading-tight">
                  {productData.title}
                </h1>
              </div>

              <div className="inline-flex items-center gap-3 rounded-lg bg-[#0F2133]/60 border border-white/10 px-4 py-3 w-fit">
                <FiStar className="h-5 w-5 text-yellow-400" />
                <span className="text-sm font-semibold text-[#E7F3FF]">
                  {productData.rating?.rate} / 5 Rating
                </span>
              </div>

              <div className="pt-4 border-t border-white/10">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#A0D4EA]/70">
                  Price
                </p>
                <div className="mt-3 text-5xl font-bold text-[#E8F7FF]">
                  ${productData.price}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="rounded-lg border border-white/10 bg-[#0F2133]/90 p-4 hover:bg-[#0F2133] transition-colors">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#A0C8DF]/65">
                    Stock Count
                  </p>
                  <p className="mt-2 text-xl font-bold text-white">
                    {productData.rating?.count}
                  </p>
                </div>
                <div className="rounded-lg border border-white/10 bg-[#0F2133]/90 p-4 hover:bg-[#0F2133] transition-colors">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#A0C8DF]/65">
                    Category
                  </p>
                  <p className="mt-2 text-xl font-bold text-[#A0D4EA]">
                    {productData.category}
                  </p>
                </div>
              </div>

              <div className="pt-4">
                <ButtonAddProduct product={productData} />
              </div>

              <div className="pt-4 border-t border-white/10">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#A0D4EA]/70">
                  Description
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#B7C9D5] line-clamp-4">
                  {productData.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default product;
