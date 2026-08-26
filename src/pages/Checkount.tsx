import React, { useState } from "react";
import type { FormEvent } from "react";
import type { CartItem, OrderCustomer } from "../types";

interface CheckoutProps {
  cart: CartItem[];
  onSubmit: (customer: OrderCustomer) => void;
  onBack: () => void;
}

const Checkout: React.FC<CheckoutProps> = ({
  cart,
  onSubmit,
  onBack,
}) => {
  const [customer, setCustomer] = useState<OrderCustomer>({
    name: "",
    phone: "",
    address: "",
    note: "",
  });

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const updateField = (
    field: keyof OrderCustomer,
    value: string
  ) => {
    setCustomer((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!customer.name || !customer.phone || !customer.address) {
      alert("Iltimos, barcha majburiy maydonlarni to'ldiring.");
      return;
    }

    onSubmit(customer);
  };

  return (
    <main className="min-h-[70vh] bg-gray-50 px-4 py-8 dark:bg-gray-950">
      <div className="mx-auto max-w-5xl">
        <button
          onClick={onBack}
          className="mb-6 font-semibold text-indigo-600 hover:underline"
        >
          ← Savatga qaytish
        </button>

        <div className="grid gap-6 lg:grid-cols-[1fr_350px]">
          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900 md:p-8"
          >
            <h1 className="mb-2 text-3xl font-black text-gray-900 dark:text-white">
              Buyurtmani shaxsiylashtirish
            </h1>

            <p className="mb-8 text-gray-500">
              Buyurtmani yetkazib berish uchun ma'lumotlaringizni kiriting.
            </p>

            <div className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-bold">
                  Ism va familiya *
                </label>

                <input
                  value={customer.name}
                  onChange={(e) =>
                    updateField("name", e.target.value)
                  }
                  placeholder="Ali Valiyev"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none focus:border-indigo-500 dark:border-gray-700 dark:bg-gray-800"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold">
                  Telefon *
                </label>

                <input
                  value={customer.phone}
                  onChange={(e) =>
                    updateField("phone", e.target.value)
                  }
                  placeholder="+998 90 123 45 67"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none focus:border-indigo-500 dark:border-gray-700 dark:bg-gray-800"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold">
                  Manzil *
                </label>

                <textarea
                  value={customer.address}
                  onChange={(e) =>
                    updateField("address", e.target.value)
                  }
                  placeholder="Toshkent shahri, Chilonzor..."
                  rows={3}
                  className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none focus:border-indigo-500 dark:border-gray-700 dark:bg-gray-800"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold">
                  Buyurtma uchun izoh
                </label>

                <textarea
                  value={customer.note}
                  onChange={(e) =>
                    updateField("note", e.target.value)
                  }
                  placeholder="Masalan: eshik oldiga qoldiring..."
                  rows={3}
                  className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none focus:border-indigo-500 dark:border-gray-700 dark:bg-gray-800"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-indigo-600 py-4 font-bold text-white transition hover:bg-indigo-700"
              >
                ✅ Buyurtmani tasdiqlash
              </button>
            </div>
          </form>

          {/* Summary */}
          <div className="h-fit rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
            <h2 className="mb-5 text-xl font-black">
              Buyurtma tarkibi
            </h2>

            <div className="space-y-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-16 w-16 rounded-xl object-cover"
                  />

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold">
                      {item.title}
                    </p>

                    <p className="text-sm text-gray-500">
                      {item.quantity} × ${item.price.toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-between border-t border-gray-200 pt-5 dark:border-gray-800">
              <span className="font-bold">Jami</span>

              <span className="text-2xl font-black text-indigo-600">
                ${total.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Checkout;