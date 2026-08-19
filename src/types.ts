export interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
  description?: string;
  rating?: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface OrderCustomer {
  name: string;
  phone: string;
  address: string;
  note: string;
}

export interface Order {
  id: number;
  items: CartItem[];
  customer: OrderCustomer;
  total: number;
  status: "pending" | "processing" | "completed" | "cancelled";
  createdAt: string;
}