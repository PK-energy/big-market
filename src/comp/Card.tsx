import React from "react";

interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
  rating?: number;
}

interface CardProps {
  product: Product;
  onAdd: (product: Product) => void;
  onView: (product: Product) => void;
}

const Card: React.FC<CardProps> = ({
  product,
  onAdd,
  onView,
}) => {
  return (
    <div className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-gray-800 dark:bg-gray-900">
      
      {/* Image */}
      <div
        onClick={() => onView(product)}
        className="relative h-60 cursor-pointer overflow-hidden bg-gray-100 dark:bg-gray-800"
      >
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        <div className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-gray-800 shadow dark:bg-gray-900/90 dark:text-white">
          {product.category}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="mb-2 line-clamp-2 min-h-[48px] text-base font-bold text-gray-900 dark:text-white">
          {product.title}
        </h3>

        <div className="mb-3 flex items-center justify-between">
          <span className="text-xl font-black text-indigo-600 dark:text-indigo-400">
            ${product.price.toFixed(2)}
          </span>

          {product.rating && (
            <span className="text-sm text-yellow-500">
              ⭐ {product.rating}
            </span>
          )}
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => onView(product)}
            className="flex-1 rounded-xl border border-gray-300 px-3 py-2.5 text-sm font-semibold transition hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
          >
            Ko'rish
          </button>

          <button
            onClick={() => onAdd(product)}
            className="flex-1 rounded-xl bg-indigo-600 px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 active:scale-95"
          >
            🛒 Qo'shish
          </button>
        </div>
      </div>
    </div>
  );
};

export default Card;