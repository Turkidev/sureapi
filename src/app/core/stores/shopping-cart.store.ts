import { Injectable, inject, signal, computed } from '@angular/core';
import { CartItem, CartSummary } from '@core/models/cart.interface';

@Injectable({ providedIn: 'root' })
export class ShoppingCartStore {
  readonly #cartItems = signal<CartItem[]>([]);
  
  readonly cartItems = this.#cartItems.asReadonly();
  
  readonly itemCount = computed(() => this.#cartItems().length);
  
  readonly subtotal = computed(() => 
    this.#cartItems().reduce((sum, item) => sum + (item.price * item.quantity), 0)
  );
  
  readonly tax = computed(() => this.subtotal() * 0.08); // 8% tax rate
  
  readonly shipping = computed(() => {
    const subtotal = this.subtotal();
    return subtotal > 50 ? 0 : 5.99; // Free shipping over $50
  });
  
  readonly discount = computed(() => {
    const subtotal = this.subtotal();
    return subtotal > 100 ? subtotal * 0.1 : 0; // 10% discount over $100
  });
  
  readonly totalAmount = computed(() => 
    this.subtotal() + this.tax() + this.shipping() - this.discount()
  );
  
  readonly cartSummary = computed((): CartSummary => ({
    itemCount: this.itemCount(),
    totalAmount: this.totalAmount(),
    subtotal: this.subtotal(),
    tax: this.tax(),
    shipping: this.shipping(),
    discount: this.discount()
  }));

  addItem(product: any, quantity: number = 1): void {
    const cartItem: CartItem = {
      id: `${product.id}-${Date.now()}`,
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity,
      imageUrl: product.imageUrl,
      inStock: product.inStock,
      stockCount: product.stockCount
    };

    this.#cartItems.update(items => {
      const existing = items.find(i => i.productId === product.id);
      if (existing) {
        return items.map(i => 
          i.productId === product.id 
            ? { ...i, quantity: i.quantity + quantity }
            : i
        );
      }
      return [...items, cartItem];
    });
  }

  updateQuantity(itemId: string, quantity: number): void {
    if (quantity <= 0) {
      this.removeItem(itemId);
      return;
    }

    this.#cartItems.update(items =>
      items.map(item =>
        item.id === itemId ? { ...item, quantity } : item
      )
    );
  }

  removeItem(itemId: string): void {
    this.#cartItems.update(items => 
      items.filter(item => item.id !== itemId)
    );
  }

  clearCart(): void {
    this.#cartItems.set([]);
  }

  hasItems(): boolean {
    return this.itemCount() > 0;
  }

  getItemById(itemId: string): CartItem | undefined {
    return this.#cartItems().find(item => item.id === itemId);
  }

  getItemByProductId(productId: string): CartItem | undefined {
    return this.#cartItems().find(item => item.productId === productId);
  }
} 