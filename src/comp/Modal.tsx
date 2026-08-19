import React, { useEffect } from "react";

interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
  description?: string;
  rating?: number;
}

interface ModalProps {
  product: Product | null;
  onClose: () => void;
  onAdd: (product: Product) => void;
}

const Modal: React.FC<ModalProps> = ({
  product,
  onClose,
  onAdd,
}) => {
  useEffect(() => {
    if (!product) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl dark:bg-gray-900"
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-xl text-white transition hover:bg-black"
        >
          ✕
        </button>

        <div className="grid md:grid-cols-2">
          {/* Image */}
          <div className="h-80 bg-gray-100 dark:bg-gray-800 md:h-[500px]">
            <img
              src={product.image}
              alt={product.title}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Info */}
          <div className="flex flex-col justify-center p-6 md:p-10">
            <span className="mb-3 w-fit rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
              {product.category}
            </span>

            <h2 className="mb-4 text-3xl font-black text-gray-900 dark:text-white">
              {product.title}
            </h2>

            {product.rating && (
              <div className="mb-4 text-yellow-500">
                ⭐ {product.rating} / 5
              </div>
            )}

            <p className="mb-6 leading-7 text-gray-600 dark:text-gray-300">
              {product.description ||
                "Bu mahsulot haqida batafsil ma'lumot hozircha mavjud emas."}
            </p>

            <div className="mb-6 text-3xl font-black text-indigo-600 dark:text-indigo-400">
              ${product.price.toFixed(2)}
            </div>

            <button
              onClick={() => {
                onAdd(product);
                onClose();
              }}
              className="w-full rounded-2xl bg-indigo-600 py-4 font-bold text-white transition hover:bg-indigo-700 active:scale-[0.98]"
            >
              🛒 Savatga qo'shish
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;