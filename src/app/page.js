import fetchProduct from "@/action/fetchProducts";
import ButtonAddProduct from "@/components/ButtonAddProduct/ButtonAddProduct";
import Link from "next/link";
import * as HoverCard from "@radix-ui/react-hover-card";

export default async function Home() {
  const products = await fetchProduct();

  return (
    <div className="flex flex-wrap justify-center gap-8 p-8 bg-slate-100 min-h-screen">
      {products?.map((item) => (
        <HoverCard.Root key={item.id}>
          <HoverCard.Trigger asChild>
            <div className="w-60 overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-xl cursor-pointer">
              <div className="relative overflow-hidden bg-slate-950 p-8">
                <img
                  className="h-40 w-full object-contain"
                  draggable={false}
                  alt="product"
                  src={item.image}
                />
              </div>
              <div className="flex flex-col gap-2 p-4">
                <div className="flex items-center gap-3">
                  <div className="flex flex-col overflow-hidden gap-y-3 flex-1">
                    <h4 className="m-0 truncate text-base font-medium text-slate-950">
                      <Link
                        href={`/${item.id}`}
                        className="hover:text-slate-600"
                      >
                        {item.title}
                      </Link>
                    </h4>
                    <p className="m-0 my-2 truncate text-xs text-slate-600">
                      {item.description}
                    </p>
                    <p className="m-0 truncate text-2xl font-bold text-slate-950">
                      ${item.price}
                    </p>
                    <ButtonAddProduct product={item} />
                  </div>
                </div>
              </div>
            </div>
          </HoverCard.Trigger>
        </HoverCard.Root>
      ))}
    </div>
  );
}
