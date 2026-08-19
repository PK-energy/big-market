import React from "react";

interface ToogleProps {
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
}

const Toogle: React.FC<ToogleProps> = ({
  darkMode,
  setDarkMode,
}) => {
  return (
    <button
      onClick={() => setDarkMode(!darkMode)}
      aria-label="Theme toggle"
      className={`relative flex h-10 w-[76px] items-center rounded-full p-1 transition-colors duration-300 ${
        darkMode
          ? "bg-indigo-600"
          : "bg-gray-200"
      }`}
    >
      <div
        className={`flex h-8 w-8 items-center justify-center rounded-full bg-white text-lg shadow-md transition-transform duration-300 ${
          darkMode
            ? "translate-x-9"
            : "translate-x-0"
        }`}
      >
        {darkMode ? "🌙" : "☀️"}
      </div>
    </button>
  );
};

export default Toogle;