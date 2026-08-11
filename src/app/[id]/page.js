import fetchParam from "@/action/fetchParam";
import ButtonAddProduct from "@/components/ButtonAddProduct/ButtonAddProduct";
import * as AspectRatio from "@radix-ui/react-aspect-ratio";
import { notFound } from "next/navigation";
import { FiStar } from "react-icons/fi";

const product = async ({ params }) => {
  const { id } = await params;
  const productData = await fetchParam(id);

  if (!productData) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#07121d] px-4 py-10 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr_1fr] items-start">
          <div className="overflow-hidden rounded-lg border border-white/10 bg-[#0B1A2B]/95 p-4">
            <AspectRatio.Root ratio={4 / 5} className="bg-[#0D1D2A] p-4">
              <img
                src={productData.image}
                alt={productData.title}
                className="h-full w-full object-contain"
              />
            </AspectRatio.Root>
          </div>

          <section className="rounded-lg border border-white/10 bg-[#07131d]/90 p-6 shadow-sm shadow-black/40">
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-[#A0D4EA]/70">
                    {productData.category}
                  </p>
                  <h1 className="mt-2 text-3xl font-semibold text-white">
                    {productData.title}
                  </h1>
                </div>
              </div>
              <div className="text-[12px] text-[#E7F3FF] rounded-lg border border-white/10 bg-white/5 w-15 py-2 px-2 inline-flex items-center gap-2">
                <FiStar className="h-4 w-4 text-yellow-300" />
                <span className="">{productData.rating?.rate} / 5</span>
              </div>

              <div className="rounded-lg border border-white/10 bg-[#081a27]/90 p-5 text-sm text-[#B7C9D5]">
                <p className="text-xs uppercase tracking-[0.28em] text-[#A0D4EA]/70">
                  Description
                </p>
                <p className="mt-3 leading-7">{productData.description}</p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-lg border border-white/10 bg-[#0F2133]/90 p-4">
                  <p className="text-[11px] uppercase tracking-[0.28em] text-[#A0C8DF]/65">
                    Counts
                  </p>
                  <p className="mt-2 text-white">{productData.rating?.count}</p>
                </div>
                <div className="rounded-lg border border-white/10 bg-[#0F2133]/90 p-4">
                  <p className="text-[11px] uppercase tracking-[0.28em] text-[#A0C8DF]/65">
                    Category
                  </p>
                  <p className="mt-2 text-white">{productData.category}</p>
                </div>
              </div>
            </div>
          </section>

          <aside className="rounded-lg border border-white/10 bg-[#07131d]/90 p-6 shadow-sm shadow-black/40">
            <div className="mb-6">
              <p className="text-xs uppercase tracking-[0.28em] text-[#A0D4EA]/70">
                Price
              </p>
              <div className="mt-2 text-3xl font-semibold text-[#E8F7FF]">
                ${productData.price}
              </div>
            </div>

            <ButtonAddProduct product={productData} />
          </aside>
        </div>
      </div>
    </main>
  );
};

export default product;
