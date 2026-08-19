import React from "react";
import Card from "./Card";

interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
  rating?: number;
  description?: string;
}

interface ProductProps {
  products: Product[];
  onAdd: (product: Product) => void;
  onView: (product: Product) => void;
}

const Product: React.FC<ProductProps> = ({
  products,
  onAdd,
  onView,
}) => {
  if (products.length === 0) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <div className="text-center">
          <div className="mb-3 text-5xl">😕</div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">
            Mahsulot topilmadi
          </h3>
          <p className="mt-2 text-gray-500">
            Boshqa mahsulot yoki kategoriya qidirib ko'ring.
          </p>
        </div>
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-6 flex items-end justify-between">
        <div>
          <p className="mb-1 text-sm font-semibold text-indigo-600 dark:text-indigo-400">
            SHOP
          </p>

          <h2 className="text-2xl font-black text-gray-900 dark:text-white md:text-3xl">
            Barcha mahsulotlar
          </h2>
        </div>

        <span className="rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-600 dark:bg-gray-800 dark:text-gray-300">
          {products.length} ta mahsulot
        </span>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product) => (
          <Card
            key={product.id}
            product={product}
            onAdd={onAdd}
            onView={onView}
          />
        ))}
      </div>
    </section>
  );
};

export default Product;