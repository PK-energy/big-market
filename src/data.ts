import type { Product } from "./types";

export const products: Product[] = [
  {
    id: 1,
    title: "Premium Wireless Headphones",
    price: 89.99,
    category: "Electronics",
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
    description:
      "Yuqori sifatli ovoz, qulay dizayn va uzoq vaqt ishlaydigan batareyaga ega premium wireless quloqchin.",
  },
  {
    id: 2,
    title: "Smart Watch Pro",
    price: 129.99,
    category: "Electronics",
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1544117519-31a4b719223d?auto=format&fit=crop&w=900&q=80",
    description:
      "Sport, sog‘lom turmush va kundalik foydalanish uchun zamonaviy smart watch.",
  },
  {
    id: 3,
    title: "Classic White Sneakers",
    price: 64.99,
    category: "Shoes",
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
    description:
      "Kundalik kiyish uchun qulay va minimalist oq krossovka.",
  },
  {
    id: 4,
    title: "Urban Backpack",
    price: 49.99,
    category: "Accessories",
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80",
    description:
      "Laptop va kundalik buyumlarni olib yurish uchun mustahkam va zamonaviy ryukzak.",
  },
  {
    id: 5,
    title: "Minimal Desk Lamp",
    price: 34.99,
    category: "Home",
    rating: 4.4,
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80",
    description:
      "Ish stoli uchun zamonaviy va minimalistik LED chiroq.",
  },
  {
    id: 6,
    title: "Mechanical Keyboard",
    price: 79.99,
    category: "Electronics",
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=80",
    description:
      "Dasturchilar va gamerlar uchun tezkor va qulay mechanical keyboard.",
  },
  {
    id: 7,
    title: "Premium Coffee Mug",
    price: 19.99,
    category: "Home",
    rating: 4.3,
    image:
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=80",
    description:
      "Issiq ichimliklar uchun sifatli va chiroyli ceramic mug.",
  },
  {
    id: 8,
    title: "Classic Leather Wallet",
    price: 39.99,
    category: "Accessories",
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=900&q=80",
    description:
      "Kartalar va naqd pul uchun ixcham va elegant leather wallet.",
  },
];

export const categories = [
  "All",
  ...Array.from(new Set(products.map((product) => product.category))),
];