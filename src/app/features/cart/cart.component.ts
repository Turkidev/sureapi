import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ShoppingCartStore } from '@core/stores/shopping-cart.store';
import { CartItem } from '@core/models/cart.interface';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatTableModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    ReactiveFormsModule
  ],
  template: `
    <div class="cart-container">
      <div class="cart-header">
        <h1>Shopping Cart</h1>
        @if (cartStore.itemCount() > 0) {
          <span class="item-count">{{ cartStore.itemCount() }} items</span>
        }
      </div>

      @if (cartStore.itemCount() === 0) {
        <mat-card class="empty-cart">
          <mat-card-content>
            <mat-icon>shopping_cart</mat-icon>
            <h2>Your cart is empty</h2>
            <p>Looks like you haven't added any items to your cart yet.</p>
            <button mat-raised-button color="primary" routerLink="/products">
              Continue Shopping
            </button>
          </mat-card-content>
        </mat-card>
      } @else {
        <div class="cart-content">
          <!-- Cart Items -->
          <mat-card class="cart-items">
            <mat-card-header>
              <mat-card-title>Cart Items</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <table mat-table [dataSource]="cartStore.cartItems()" class="cart-table">
                <!-- Product Image -->
                <ng-container matColumnDef="image">
                  <th mat-header-cell *matHeaderCellDef></th>
                  <td mat-cell *matCellDef="let item">
                    <img [src]="item.imageUrl" [alt]="item.name" class="product-image">
                  </td>
                </ng-container>

                <!-- Product Name -->
                <ng-container matColumnDef="name">
                  <th mat-header-cell *matHeaderCellDef>Product</th>
                  <td mat-cell *matCellDef="let item">
                    <div class="product-info">
                      <h3>{{ item.name }}</h3>
                      @if (!item.inStock) {
                        <span class="out-of-stock">Out of Stock</span>
                      }
                    </div>
                  </td>
                </ng-container>

                <!-- Price -->
                <ng-container matColumnDef="price">
                  <th mat-header-cell *matHeaderCellDef>Price</th>
                  <td mat-cell *matCellDef="let item">
                    <span class="price">{{ item.price | currency }}</span>
                  </td>
                </ng-container>

                <!-- Quantity -->
                <ng-container matColumnDef="quantity">
                  <th mat-header-cell *matHeaderCellDef>Quantity</th>
                  <td mat-cell *matCellDef="let item">
                    <div class="quantity-controls">
                      <button mat-icon-button 
                              (click)="updateQuantity(item.id, item.quantity - 1)"
                              [disabled]="item.quantity <= 1">
                        <mat-icon>remove</mat-icon>
                      </button>
                      <span class="quantity">{{ item.quantity }}</span>
                      <button mat-icon-button 
                              (click)="updateQuantity(item.id, item.quantity + 1)"
                              [disabled]="item.quantity >= item.stockCount">
                        <mat-icon>add</mat-icon>
                      </button>
                    </div>
                  </td>
                </ng-container>

                <!-- Total -->
                <ng-container matColumnDef="total">
                  <th mat-header-cell *matHeaderCellDef>Total</th>
                  <td mat-cell *matCellDef="let item">
                    <span class="total">{{ item.price * item.quantity | currency }}</span>
                  </td>
                </ng-container>

                <!-- Actions -->
                <ng-container matColumnDef="actions">
                  <th mat-header-cell *matHeaderCellDef></th>
                  <td mat-cell *matCellDef="let item">
                    <button mat-icon-button color="warn" (click)="removeItem(item.id)">
                      <mat-icon>delete</mat-icon>
                    </button>
                  </td>
                </ng-container>

                <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
                <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
              </table>
            </mat-card-content>
          </mat-card>

          <!-- Cart Summary -->
          <mat-card class="cart-summary">
            <mat-card-header>
              <mat-card-title>Order Summary</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <div class="summary-row">
                <span>Subtotal ({{ cartStore.itemCount() }} items)</span>
                <span>{{ cartStore.subtotal() | currency }}</span>
              </div>
              
              <div class="summary-row">
                <span>Shipping</span>
                <span>{{ cartStore.shipping() | currency }}</span>
              </div>
              
              <div class="summary-row">
                <span>Tax</span>
                <span>{{ cartStore.tax() | currency }}</span>
              </div>
              
              @if (cartStore.discount() > 0) {
                <div class="summary-row discount">
                  <span>Discount (10% off over $100)</span>
                  <span>-{{ cartStore.discount() | currency }}</span>
                </div>
              }
              
              <div class="summary-row total">
                <span>Total</span>
                <span>{{ cartStore.totalAmount() | currency }}</span>
              </div>

              @if (cartStore.shipping() === 0) {
                <div class="free-shipping">
                  <mat-icon>local_shipping</mat-icon>
                  <span>Free shipping on orders over $50!</span>
                </div>
              }

              @if (cartStore.discount() > 0) {
                <div class="discount-applied">
                  <mat-icon>local_offer</mat-icon>
                  <span>10% discount applied!</span>
                </div>
              }
            </mat-card-content>
            <mat-card-actions>
              <button mat-raised-button 
                      color="primary" 
                      class="checkout-btn"
                      (click)="proceedToCheckout()"
                      [disabled]="!canCheckout()">
                Proceed to Checkout
              </button>
              <button mat-stroked-button 
                      class="continue-shopping-btn"
                      routerLink="/products">
                Continue Shopping
              </button>
            </mat-card-actions>
          </mat-card>
        </div>
      }
    </div>
  `,
  styles: [`
    .cart-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 24px;
    }

    .cart-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
    }

    .cart-header h1 {
      margin: 0;
      color: #333;
    }

    .item-count {
      color: #666;
      font-size: 1.1em;
    }

    .empty-cart {
      text-align: center;
      padding: 60px 20px;
    }

    .empty-cart mat-icon {
      font-size: 64px;
      width: 64px;
      height: 64px;
      color: #ccc;
      margin-bottom: 16px;
    }

    .empty-cart h2 {
      margin: 0 0 8px 0;
      color: #333;
    }

    .empty-cart p {
      margin: 0 0 24px 0;
      color: #666;
    }

    .cart-content {
      display: grid;
      grid-template-columns: 1fr 350px;
      gap: 24px;
    }

    .cart-items {
      min-height: 400px;
    }

    .cart-table {
      width: 100%;
    }

    .product-image {
      width: 60px;
      height: 60px;
      object-fit: cover;
      border-radius: 8px;
    }

    .product-info h3 {
      margin: 0 0 4px 0;
      font-size: 1em;
      color: #333;
    }

    .out-of-stock {
      color: #f44336;
      font-size: 0.9em;
      font-weight: 500;
    }

    .price, .total {
      font-weight: 600;
      color: #2e7d32;
    }

    .quantity-controls {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .quantity {
      min-width: 30px;
      text-align: center;
      font-weight: 500;
    }

    .cart-summary {
      height: fit-content;
      position: sticky;
      top: 24px;
    }

    .summary-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 8px 0;
      border-bottom: 1px solid #f0f0f0;
    }

    .summary-row:last-of-type {
      border-bottom: none;
    }

    .summary-row.discount {
      color: #2e7d32;
      font-weight: 500;
    }

    .summary-row.total {
      font-size: 1.2em;
      font-weight: bold;
      color: #333;
      border-top: 2px solid #e0e0e0;
      margin-top: 8px;
      padding-top: 16px;
    }

    .free-shipping, .discount-applied {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-top: 16px;
      padding: 12px;
      border-radius: 8px;
      font-size: 0.9em;
    }

    .free-shipping {
      background: #e8f5e8;
      color: #2e7d32;
    }

    .discount-applied {
      background: #fff3e0;
      color: #f57c00;
    }

    .checkout-btn {
      width: 100%;
      height: 48px;
      margin-bottom: 12px;
    }

    .continue-shopping-btn {
      width: 100%;
    }

    @media (max-width: 1024px) {
      .cart-content {
        grid-template-columns: 1fr;
      }

      .cart-summary {
        position: static;
      }
    }

    @media (max-width: 768px) {
      .cart-container {
        padding: 16px;
      }

      .cart-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 8px;
      }

      .cart-table {
        font-size: 0.9em;
      }

      .product-image {
        width: 50px;
        height: 50px;
      }

      .quantity-controls {
        flex-direction: column;
        gap: 4px;
      }
    }
  `]
})
export class CartComponent {
  cartStore = inject(ShoppingCartStore);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);

  displayedColumns = ['image', 'name', 'price', 'quantity', 'total', 'actions'];

  updateQuantity(itemId: string, quantity: number): void {
    this.cartStore.updateQuantity(itemId, quantity);
  }

  removeItem(itemId: string): void {
    this.cartStore.removeItem(itemId);
    this.snackBar.open('Item removed from cart', 'Close', {
      duration: 3000,
      horizontalPosition: 'end',
      verticalPosition: 'top'
    });
  }

  proceedToCheckout(): void {
    if (this.canCheckout()) {
      this.router.navigate(['/checkout']);
    }
  }

  canCheckout(): boolean {
    return this.cartStore.hasItems() && 
           this.cartStore.cartItems().every(item => item.inStock);
  }
} 