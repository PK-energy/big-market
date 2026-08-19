import React, { useEffect, useMemo, useState } from "react";
import Navbar from "./comp/Navbar";
import Toogle from "./comp/Toogle";
import Modal from "./comp/Modal";

import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import AdminPage from "./pages/Admin";

import { products as initialProducts } from "./data";
import type {
  CartItem,
  Order,
  OrderCustomer,
  Product,
} from "./types";

type Page = "home" | "cart" | "checkout" | "admin";

const App: React.FC = () => {
  // =========================
  // STATE
  // =========================

  const [page, setPage] = useState<Page>("home");

  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem("shoply_products");

    return saved
      ? JSON.parse(saved)
      : initialProducts;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem("shoply_cart");

    return saved ? JSON.parse(saved) : [];
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem("shoply_orders");

    return saved ? JSON.parse(saved) : [];
  });

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    return localStorage.getItem("shoply_theme") === "dark";
  });

  const [selectedProduct, setSelectedProduct] =
    useState<Product | null>(null);

  const [search, setSearch] = useState("");

  // =========================
  // LOCAL STORAGE
  // =========================

  useEffect(() => {
    localStorage.setItem(
      "shoply_products",
      JSON.stringify(products)
    );
  }, [products]);

  useEffect(() => {
    localStorage.setItem(
      "shoply_cart",
      JSON.stringify(cart)
    );
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(
      "shoply_orders",
      JSON.stringify(orders)
    );
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(
      "shoply_theme",
      darkMode ? "dark" : "light"
    );

    document.documentElement.classList.toggle(
      "dark",
      darkMode
    );
  }, [darkMode]);

  // =========================
  // SEARCH
  // =========================

  const filteredProducts = useMemo(() => {
    const value = search.toLowerCase().trim();

    if (!value) {
      return products;
    }

    return products.filter((product) => {
      return (
        product.title.toLowerCase().includes(value) ||
        product.category.toLowerCase().includes(value) ||
        product.description
          ?.toLowerCase()
          .includes(value)
      );
    });
  }, [products, search]);

  // =========================
  // CART
  // =========================

  const addToCart = (product: Product) => {
    setCart((currentCart) => {
      const existing = currentCart.find(
        (item) => item.id === product.id
      );

      if (existing) {
        return currentCart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item
        );
      }

      return [
        ...currentCart,
        {
          ...product,
          quantity: 1,
        },
      ];
    });
  };

  const increaseQuantity = (id: number) => {
    setCart((currentCart) =>
      currentCart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    );
  };

  const decreaseQuantity = (id: number) => {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id: number) => {
    setCart((currentCart) =>
      currentCart.filter((item) => item.id !== id)
    );
  };

  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  // =========================
  // CHECKOUT
  // =========================

  const submitOrder = (customer: OrderCustomer) => {
    if (cart.length === 0) {
      alert("Savat bo'sh.");
      return;
    }

    const total = cart.reduce(
      (sum, item) =>
        sum + item.price * item.quantity,
      0
    );

    const newOrder: Order = {
      id: Date.now(),
      items: cart,
      customer,
      total,
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    setOrders((currentOrders) => [
      newOrder,
      ...currentOrders,
    ]);

    setCart([]);

    alert(
      `Buyurtma muvaffaqiyatli qabul qilindi! #${newOrder.id}`
    );

    setPage("home");
  };

  // =========================
  // ADMIN
  // =========================

  const deleteProduct = (id: number) => {
    setProducts((currentProducts) =>
      currentProducts.filter(
        (product) => product.id !== id
      )
    );

    setCart((currentCart) =>
      currentCart.filter(
        (item) => item.id !== id
      )
    );
  };

  const updateProduct = (product: Product) => {
    setProducts((currentProducts) =>
      currentProducts.map((item) =>
        item.id === product.id
          ? product
          : item
      )
    );
  };

  const addProduct = (product: Product) => {
    setProducts((currentProducts) => [
      product,
      ...currentProducts,
    ]);
  };

  // =========================
  // NAVIGATION
  // =========================

  const goHome = () => {
    setPage("home");
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const goCart = () => {
    setPage("cart");
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const goCheckout = () => {
    if (cart.length === 0) {
      alert("Avval savatga mahsulot qo'shing.");
      return;
    }

    setPage("checkout");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const goAdmin = () => {
    setPage("admin");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // =========================
  // PAGE
  // =========================

  const renderPage = () => {
    switch (page) {
      case "cart":
        return (
          <Cart
            cart={cart}
            onIncrease={increaseQuantity}
            onDecrease={decreaseQuantity}
            onRemove={removeFromCart}
            onCheckout={goCheckout}
            onHome={goHome}
          />
        );

      case "checkout":
        return (
          <Checkout
            cart={cart}
            onSubmit={submitOrder}
            onBack={goCart}
          />
        );

      case "admin":
        return (
          <AdminPage
            products={products}
            onDelete={deleteProduct}
            onUpdate={updateProduct}
            onAdd={addProduct}
          />
        );

      default:
        return (
          <Home
            products={filteredProducts}
            onAdd={addToCart}
            onView={setSelectedProduct}
          />
        );
    }
  };

  // =========================
  // UI
  // =========================

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 transition-colors dark:bg-gray-950 dark:text-white">

      {/* NAVBAR */}
      <Navbar
        cartCount={cartCount}
        onCartClick={goCart}
        onHomeClick={goHome}
        onAdminClick={goAdmin}
        onSearch={setSearch}
      />

      {/* THEME TOGGLE */}
      <div className="fixed bottom-5 left-5 z-40">
        <div className="rounded-2xl border border-gray-200 bg-white p-1.5 shadow-xl dark:border-gray-800 dark:bg-gray-900">
          <Toogle
            darkMode={darkMode}
            setDarkMode={setDarkMode}
          />
        </div>
      </div>

      {/* PAGE */}
      {renderPage()}

      {/* PRODUCT MODAL */}
      <Modal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAdd={addToCart}
      />

      {/* FOOTER */}
      <footer className="border-t border-gray-200 bg-white py-10 dark:border-gray-800 dark:bg-gray-950">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid gap-8 md:grid-cols-3">

            <div>
              <h2 className="text-xl font-black text-indigo-600">
                Shoply
              </h2>

              <p className="mt-3 max-w-sm text-sm leading-6 text-gray-500">
                Zamonaviy React + TypeScript
                texnologiyalarida yaratilgan
                online do'kon.
              </p>
            </div>

            <div>
              <h3 className="font-bold">
                Sahifalar
              </h3>

              <div className="mt-3 space-y-2 text-sm text-gray-500">
                <button
                  onClick={goHome}
                  className="block hover:text-indigo-600"
                >
                  Bosh sahifa
                </button>

                <button
                  onClick={goCart}
                  className="block hover:text-indigo-600"
                >
                  Savat
                </button>

                <button
                  onClick={goAdmin}
                  className="block hover:text-indigo-600"
                >
                  Admin
                </button>
              </div>
            </div>

            <div>
              <h3 className="font-bold">
                Ma'lumot
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Buyurtmalaringiz brauzeringizdagi
                localStorage orqali saqlanadi.
              </p>

              <p className="mt-4 text-xs text-gray-400">
                © 2026 Shoply
              </p>
            </div>

          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;