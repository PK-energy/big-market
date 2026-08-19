import React from "react";

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
  onHomeClick: () => void;
  onAdminClick: () => void;
  onSearch: (value: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  onCartClick,
  onHomeClick,
  onAdminClick,
  onSearch,
}) => {
  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur-md dark:border-gray-800 dark:bg-gray-950/90">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4">
        
        {/* Logo */}
        <button
          onClick={onHomeClick}
          className="flex items-center gap-2 text-xl font-black text-indigo-600 dark:text-indigo-400"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white">
            S
          </span>
          Shoply
        </button>

        {/* Search */}
        <div className="hidden flex-1 md:block">
          <div className="relative mx-auto max-w-xl">
            <input
              type="text"
              placeholder="Mahsulot qidirish..."
              onChange={(e) => onSearch(e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-gray-100 px-4 py-2.5 pl-11 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-gray-700 dark:bg-gray-900"
            />

            <span className="absolute left-4 top-2.5 text-lg">
              🔍
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="ml-auto flex items-center gap-2">
          
          <button
            onClick={onAdminClick}
            className="hidden rounded-xl px-3 py-2 text-sm font-semibold transition hover:bg-gray-100 dark:hover:bg-gray-800 sm:block"
          >
            ⚙️ Admin
          </button>

          <button
            onClick={onCartClick}
            className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-xl text-white transition hover:bg-indigo-700 active:scale-95"
          >
            🛒

            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[11px] font-bold text-white">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;