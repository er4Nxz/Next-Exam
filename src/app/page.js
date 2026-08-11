"use client";

import { useContext } from "react";
import { FiTag } from "react-icons/fi";
import Link from "next/link";
import ButtonAddProduct from "@/components/ButtonAddProduct/ButtonAddProduct";
import * as HoverCard from "@radix-ui/react-hover-card";
import { DataContext } from "@/context/ShopContext";
import FilterBar from "@/components/FilterBar/FilterBar";

const Home = () => {
  const { filteredProducts } = useContext(DataContext);

  return (
    <main className="min-h-screen bg-[#07121d] px-4 py-10 pt-2 sm:px-6 lg:px-8">
      <FilterBar />
      <div className="mx-auto max-w-350 rounded-lg border border-white/10 bg-[#07131d]/78 p-4 shadow-sm shadow-black/50 backdrop-blur-xl">
        <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.length === 0 ? (
            <div className="col-span-full rounded-lg border border-white/10 bg-[#07131d]/95 p-8 text-center text-sm text-[#A4B8C7] shadow-sm">
              No products found in this category.
            </div>
          ) : (
            filteredProducts.map((item) => (
              <HoverCard.Root key={item.id}>
                <HoverCard.Trigger asChild>
                  <article className="flex h-full min-h-96 flex-col overflow-hidden rounded-lg border border-white/10 bg-[#081623]/90 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_20px_55px_-30px_rgba(0,0,0,0.5)]">
                    <div className="relative overflow-hidden bg-[#091b29] p-4 text-center">
                      <img
                        className="mx-auto h-36 w-full max-w-56 object-contain"
                        draggable={false}
                        alt={item.title}
                        src={item.image}
                      />
                    </div>
                    <div className="flex flex-1 flex-col gap-3 p-4">
                      <span className=" rounded-lg bg-[#0C809E]/12 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-[#A0C9E2] w-fit inline-flex items-center gap-1">
                        <FiTag className="h-3 w-3 text-[#A0C9E2]" />
                        {item.category}
                      </span>
                      <div className="space-y-2">
                        <h2 className="text-base text-white">{item.title}</h2>
                        <p className="text-sm leading-6 text-[#B7C9D6] line-clamp-3">
                          {item.description}
                        </p>
                      </div>
                      <div className="mt-auto flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div className="space-y-1">
                          <p className="text-xs uppercase tracking-[0.3em] text-[#A4C8D9]/80">
                            Price
                          </p>
                          <p className="text-lg text-[#E8F7FF]">
                            ${item.price}
                          </p>
                        </div>
                        <div className="flex flex-col gap-2 sm:flex-row sm:items-center ">
                          <Link href={`/${item.id}`}>
                            <span className="text-white hover:text-[#A4C8D9]/80 text-sm">
                              View details
                            </span>
                          </Link>
                          <ButtonAddProduct product={item} />
                        </div>
                      </div>
                    </div>
                  </article>
                </HoverCard.Trigger>
              </HoverCard.Root>
            ))
          )}
        </section>
      </div>
    </main>
  );
};

export default Home;
