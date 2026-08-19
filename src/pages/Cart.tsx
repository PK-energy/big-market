import React from "react";
import type { CartItem } from "../types";

interface CartProps {
  cart: CartItem[];
  onIncrease: (id: number) => void;
  onDecrease: (id: number) => void;
  onRemove: (id: number) => void;
  onCheckout: () => void;
  onHome: () => void;
}

const Cart: React.FC<CartProps> = ({
  cart,
  onIncrease,
  onDecrease,
  onRemove,
  onCheckout,
  onHome,
}) => {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cart.length === 0) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-gray-50 px-4 dark:bg-gray-950">
        <div className="text-center">
          <div className="mb-5 text-7xl">🛒</div>

          <h1 className="text-3xl font-black text-gray-900 dark:text-white">
            Savat bo'sh
          </h1>

          <p className="mt-2 text-gray-500">
            Hali hech qanday mahsulot qo'shilmagan.
          </p>

          <button
            onClick={onHome}
            className="mt-6 rounded-xl bg-indigo-600 px-6 py-3 font-bold text-white hover:bg-indigo-700"
          >
            Xarid qilish
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-[70vh] bg-gray-50 px-4 py-8 dark:bg-gray-950">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-8 text-3xl font-black text-gray-900 dark:text-white">
          🛒 Savatingiz
        </h1>

        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          {/* Items */}
          <div className="space-y-4">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 rounded-2xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-28 w-28 rounded-xl object-cover"
                />

                <div className="flex min-w-0 flex-1 flex-col justify-between">
                  <div>
                    <h2 className="font-bold text-gray-900 dark:text-white">
                      {item.title}
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                      {item.category}
                    </p>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <div className="flex items-center rounded-xl border border-gray-200 dark:border-gray-700">
                      <button
                        onClick={() => onDecrease(item.id)}
                        className="px-3 py-2 font-bold hover:bg-gray-100 dark:hover:bg-gray-800"
                      >
                        −
                      </button>

                      <span className="px-3 font-bold">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => onIncrease(item.id)}
                        className="px-3 py-2 font-bold hover:bg-gray-100 dark:hover:bg-gray-800"
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => onRemove(item.id)}
                      className="text-sm font-semibold text-red-500 hover:text-red-600"
                    >
                      O'chirish
                    </button>
                  </div>
                </div>

                <div className="font-black text-indigo-600 dark:text-indigo-400">
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="h-fit rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
            <h2 className="text-xl font-black text-gray-900 dark:text-white">
              Buyurtma
            </h2>

            <div className="my-5 space-y-3 border-b border-gray-200 pb-5 dark:border-gray-800">
              <div className="flex justify-between text-gray-500">
                <span>Mahsulotlar</span>
                <span>${total.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-gray-500">
                <span>Yetkazib berish</span>
                <span className="font-semibold text-green-500">
                  Bepul
                </span>
              </div>
            </div>

            <div className="mb-5 flex justify-between">
              <span className="font-bold text-gray-900 dark:text-white">
                Jami
              </span>

              <span className="text-2xl font-black text-indigo-600 dark:text-indigo-400">
                ${total.toFixed(2)}
              </span>
            </div>

            <button
              onClick={onCheckout}
              className="w-full rounded-xl bg-indigo-600 py-3.5 font-bold text-white transition hover:bg-indigo-700"
            >
              Buyurtma berish →
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Cart;