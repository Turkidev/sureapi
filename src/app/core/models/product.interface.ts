export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
  inStock: boolean;
  stockCount: number;
  isPreOrder: boolean;
  availableDate?: Date;
  rating: number;
  reviewCount: number;
  tags: string[];
  specifications: Record<string, string>;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProductFilters {
  category: string;
  priceRange: [number, number];
  inStock: boolean;
  rating: number;
  searchTerm: string;
}

export interface ProductState {
  products: Product[];
  selectedProduct: Product | null;
  loading: boolean;
  filters: ProductFilters;
  error: string | null;
} 