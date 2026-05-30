export type Category = "Jewellery" | "Hair Accessories" | "Clothing";
export type Badge = "NEW" | "SALE" | null;
export type OrderStatus =
  | "pending"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";
export type Role = "user" | "admin";

export interface IUser {
  _id: string;
  name: string;
  email: string;
  role: Role;
  createdAt: string;
}

export interface IProduct {
  _id: string;
  name: string;
  description: string;
  price: number;
  originalPrice: number;
  category: Category;
  images: string[];
  sizes: string[];
  colours: { name: string; hex: string }[];
  stock: number;
  badge: Badge;
  rating: number;
  numReviews: number;
  discountPercent?: number;
  createdAt: string;
}

export interface IReview {
  _id: string;
  user: string;
  name: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface IOrderItem {
  product: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  size: string;
  colour: string;
}

export interface IOrder {
  _id: string;
  user: IUser;
  items: IOrderItem[];
  shippingAddress: {
    fullName: string;
    address: string;
    city: string;
    postcode: string;
    phone: string;
  };
  paymentMethod: string;
  itemsPrice: number;
  deliveryPrice: number;
  totalPrice: number;
  status: OrderStatus;
  isPaid: boolean;
  paidAt?: string;
  isDelivered: boolean;
  deliveredAt?: string;
  createdAt: string;
}

export interface ICartItem {
  product: IProduct;
  quantity: number;
  size: string;
  colour: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  count?: number;
}
