export interface CartItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  quantity: number;
  imageUrl: string;
  inStock: boolean;
  stockCount: number;
}

export interface CartState {
  items: CartItem[];
  loading: boolean;
  error: string | null;
}

export interface CartSummary {
  itemCount: number;
  totalAmount: number;
  subtotal: number;
  tax: number;
  shipping: number;
  discount: number;
} 