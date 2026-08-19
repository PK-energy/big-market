import React from "react";

interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
}

interface AdminProps {
  products: Product[];
  onDelete: (id: number) => void;
  onEdit: (product: Product) => void;
  onAdd: () => void;
}

const Admin: React.FC<AdminProps> = ({
  products,
  onDelete,
  onEdit,
  onAdd,
}) => {
  const totalValue = products.reduce(
    (sum, product) => sum + product.price,
    0
  );

  return (
    <section className="mx-auto max-w-7xl px-4 py-8">
      
      {/* Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            Dashboard
          </p>

          <h1 className="text-3xl font-black text-gray-900 dark:text-white">
            Admin Panel
          </h1>

          <p className="mt-1 text-gray-500">
            Do'koningizni boshqaring
          </p>
        </div>

        <button
          onClick={onAdd}
          className="rounded-xl bg-indigo-600 px-5 py-3 font-bold text-white transition hover:bg-indigo-700"
        >
          + Mahsulot qo'shish
        </button>
      </div>

      {/* Statistics */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900">
          <p className="text-sm text-gray-500">
            Mahsulotlar
          </p>

          <p className="mt-2 text-3xl font-black text-gray-900 dark:text-white">
            {products.length}
          </p>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900">
          <p className="text-sm text-gray-500">
            Kategoriyalar
          </p>

          <p className="mt-2 text-3xl font-black text-gray-900 dark:text-white">
            {new Set(products.map((p) => p.category)).size}
          </p>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900">
          <p className="text-sm text-gray-500">
            Umumiy qiymat
          </p>

          <p className="mt-2 text-3xl font-black text-indigo-600 dark:text-indigo-400">
            ${totalValue.toFixed(2)}
          </p>
        </div>
      </div>

      {/* Products table */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
        
        <div className="border-b border-gray-200 p-5 dark:border-gray-800">
          <h2 className="font-bold text-gray-900 dark:text-white">
            Mahsulotlarni boshqarish
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px]">
            <thead className="bg-gray-50 dark:bg-gray-800/50">
              <tr>
                <th className="px-5 py-4 text-left text-xs font-bold uppercase text-gray-500">
                  Mahsulot
                </th>

                <th className="px-5 py-4 text-left text-xs font-bold uppercase text-gray-500">
                  Kategoriya
                </th>

                <th className="px-5 py-4 text-left text-xs font-bold uppercase text-gray-500">
                  Narx
                </th>

                <th className="px-5 py-4 text-right text-xs font-bold uppercase text-gray-500">
                  Action
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
              {products.map((product) => (
                <tr
                  key={product.id}
                  className="transition hover:bg-gray-50 dark:hover:bg-gray-800/50"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={product.image}
                        alt={product.title}
                        className="h-12 w-12 rounded-xl object-cover"
                      />

                      <span className="max-w-[250px] truncate font-semibold text-gray-900 dark:text-white">
                        {product.title}
                      </span>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                      {product.category}
                    </span>
                  </td>

                  <td className="px-5 py-4 font-bold text-gray-900 dark:text-white">
                    ${product.price.toFixed(2)}
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => onEdit(product)}
                        className="rounded-lg bg-blue-100 px-3 py-2 text-sm font-bold text-blue-700 transition hover:bg-blue-200 dark:bg-blue-950 dark:text-blue-300"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => {
                          const confirmed = window.confirm(
                            `"${product.title}" ni o'chirmoqchimisiz?`
                          );

                          if (confirmed) {
                            onDelete(product.id);
                          }
                        }}
                        className="rounded-lg bg-red-100 px-3 py-2 text-sm font-bold text-red-700 transition hover:bg-red-200 dark:bg-red-950 dark:text-red-300"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {products.length === 0 && (
          <div className="p-12 text-center text-gray-500">
            Hozircha mahsulot yo'q.
          </div>
        )}
      </div>
    </section>
  );
};

export default Admin;