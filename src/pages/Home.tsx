import React, { useMemo, useState } from "react";
import Product from "../comp/Product";
import type { Product as ProductType } from "../types";

interface HomeProps {
  products: ProductType[];
  onAdd: (product: ProductType) => void;
  onView: (product: ProductType) => void;
}

const Home: React.FC<HomeProps> = ({
  products,
  onAdd,
  onView,
}) => {
  const [category, setCategory] = useState("All");

  const categories = [
    "All",
    ...Array.from(
      new Set(products.map((product) => product.category))
    ),
  ];

  const filteredProducts = useMemo(() => {
    if (category === "All") {
      return products;
    }

    return products.filter(
      (product) => product.category === category
    );
  }, [products, category]);

  return (
    <main>
      {/* Hero */}
      <section className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-16 md:grid-cols-2 md:py-24">
          <div className="text-white">
            <span className="mb-4 inline-block rounded-full bg-white/20 px-4 py-2 text-sm font-semibold backdrop-blur">
              🔥 Yangi kolleksiya
            </span>

            <h1 className="text-4xl font-black leading-tight md:text-6xl">
              O'zingizga kerakli
              <br />
              hamma narsa bir joyda.
            </h1>

            <p className="mt-5 max-w-xl text-lg text-white/80">
              Sifatli mahsulotlar, qulay narxlar va tezkor
              buyurtma berish imkoniyati.
            </p>

            <button
              onClick={() =>
                document
                  .getElementById("products")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="mt-8 rounded-2xl bg-white px-6 py-3 font-bold text-indigo-700 shadow-xl transition hover:scale-105"
            >
              Xaridni boshlash →
            </button>
          </div>

          <div className="hidden md:block">
            <div className="relative mx-auto max-w-md">
              <div className="absolute -inset-5 rounded-full bg-white/20 blur-3xl" />

              <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-white/10 p-4 backdrop-blur">
                <img
                  src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1000&q=80"
                  alt="Shopping"
                  className="h-[400px] w-full rounded-2xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products */}
      <div id="products" className="bg-gray-50 dark:bg-gray-950">
        <div className="mx-auto max-w-7xl px-4 pt-8">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                  category === item
                    ? "bg-indigo-600 text-white"
                    : "bg-white text-gray-600 hover:bg-indigo-50 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <Product
          products={filteredProducts}
          onAdd={onAdd}
          onView={onView}
        />
      </div>
    </main>
  );
};

export default Home;