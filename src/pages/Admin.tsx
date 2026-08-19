import React, { useState } from "react";
import AdminComponent from "../comp/Admin";
import type { Product } from "../types";

interface AdminPageProps {
  products: Product[];
  onDelete: (id: number) => void;
  onUpdate: (product: Product) => void;
  onAdd: (product: Product) => void;
}

const AdminPage: React.FC<AdminPageProps> = ({
  products,
  onDelete,
  onUpdate,
  onAdd,
}) => {
  const [editing, setEditing] = useState<Product | null>(null);
  const [showForm, setShowForm] = useState(false);

  const emptyProduct: Product = {
    id: Date.now(),
    title: "",
    price: 0,
    image:
      "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?auto=format&fit=crop&w=900&q=80",
    category: "Other",
    description: "",
    rating: 5,
  };

  const [form, setForm] = useState<Product>(emptyProduct);

  const startAdd = () => {
    setEditing(null);
    setForm({
      ...emptyProduct,
      id: Date.now(),
    });
    setShowForm(true);
  };

  const startEdit = (product: Product) => {
    setEditing(product);
    setForm(product);
    setShowForm(true);
  };

  const save = () => {
    if (!form.title || form.price <= 0) {
      alert("Mahsulot nomi va narxini to'g'ri kiriting.");
      return;
    }

    if (editing) {
      onUpdate(form);
    } else {
      onAdd(form);
    }

    setShowForm(false);
    setEditing(null);
  };

  return (
    <>
      <AdminComponent
        products={products}
        onDelete={onDelete}
        onEdit={startEdit}
        onAdd={startAdd}
      />

      {showForm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 dark:bg-gray-900">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-black">
                {editing ? "Mahsulotni tahrirlash" : "Yangi mahsulot"}
              </h2>

              <button onClick={() => setShowForm(false)} className="text-xl">
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <input
                value={form.title}
                onChange={(e) =>
                  setForm({
                    ...form,
                    title: e.target.value,
                  })
                }
                placeholder="Mahsulot nomi"
                className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 outline-none dark:border-gray-700 dark:bg-gray-800"
              />

              <input
                type="number"
                value={form.price}
                onChange={(e) =>
                  setForm({
                    ...form,
                    price: Number(e.target.value),
                  })
                }
                placeholder="Narx"
                className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 outline-none dark:border-gray-700 dark:bg-gray-800"
              />

              <input
                value={form.category}
                onChange={(e) =>
                  setForm({
                    ...form,
                    category: e.target.value,
                  })
                }
                placeholder="Kategoriya"
                className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 outline-none dark:border-gray-700 dark:bg-gray-800"
              />

              <input
                value={form.image}
                onChange={(e) =>
                  setForm({
                    ...form,
                    image: e.target.value,
                  })
                }
                placeholder="Rasm URL"
                className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 outline-none dark:border-gray-700 dark:bg-gray-800"
              />

              <textarea
                value={form.description || ""}
                onChange={(e) =>
                  setForm({
                    ...form,
                    description: e.target.value,
                  })
                }
                placeholder="Mahsulot haqida..."
                rows={4}
                className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 outline-none dark:border-gray-700 dark:bg-gray-800"
              />

              <button
                onClick={save}
                className="w-full rounded-xl bg-indigo-600 py-3.5 font-bold text-white hover:bg-indigo-700"
              >
                {editing ? "Saqlash" : "Mahsulot qo'shish"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AdminPage;
