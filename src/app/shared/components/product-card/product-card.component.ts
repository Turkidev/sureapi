import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { Product } from '@core/models/product.interface';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, MatChipsModule],
  template: `
    <mat-card class="product-card" [class.out-of-stock]="!product.inStock">
      <div class="product-image-container">
        <img mat-card-image 
             [src]="product.imageUrl" 
             [alt]="product.name" 
             loading="lazy"
             class="product-image">
        @if (!product.inStock && !product.isPreOrder) {
          <div class="out-of-stock-overlay">
            <span>Out of Stock</span>
          </div>
        }
        @if (product.isPreOrder) {
          <div class="pre-order-badge">
            <mat-chip color="accent">Pre-Order</mat-chip>
          </div>
        }
      </div>
      
      <mat-card-content class="product-content">
        <h3 class="product-name">{{ product.name }}</h3>
        <p class="product-description">{{ product.description | slice:0:100 }}{{ product.description.length > 100 ? '...' : '' }}</p>
        
        <div class="product-rating">
          <mat-icon class="star-icon">star</mat-icon>
          <span>{{ product.rating | number:'1.1-1' }}</span>
          <span class="review-count">({{ product.reviewCount }})</span>
        </div>
        
        <div class="product-price">
          <span class="price">{{ product.price | currency }}</span>
          @if (product.stockCount > 0 && product.stockCount <= 5) {
            <span class="low-stock">Only {{ product.stockCount }} left!</span>
          }
        </div>
        
        <div class="product-category">
          <mat-chip>{{ product.category }}</mat-chip>
        </div>
      </mat-card-content>
      
      <mat-card-actions class="product-actions">
        @if (product.inStock) {
          <button mat-raised-button 
                  color="primary" 
                  (click)="addToCart()"
                  class="add-to-cart-btn">
            <ng-container>
              <mat-icon>add_shopping_cart</mat-icon>
              Add to Cart
            </ng-container>
          </button>
        } @else if (product.isPreOrder) {
          <button mat-raised-button 
                  color="accent" 
                  (click)="addToCart()"
                  class="pre-order-btn">
            <ng-container>
              <mat-icon>schedule</mat-icon>
              Pre-Order
            </ng-container>
          </button>
          <p class="availability-text">
            Available {{ product.availableDate | date }}
          </p>
        } @else {
          <button mat-stroked-button 
                  disabled
                  class="out-of-stock-btn">
            <ng-container>
              <mat-icon>block</mat-icon>
              Out of Stock
            </ng-container>
          </button>
          <button mat-button 
                  color="primary"
                  (click)="notifyWhenAvailable()"
                  class="notify-btn">
            Notify when available
          </button>
        }
      </mat-card-actions>
    </mat-card>
  `,
  styles: [`
    .product-card {
      height: 100%;
      display: flex;
      flex-direction: column;
      transition: transform 0.2s ease, box-shadow 0.2s ease;
      border-radius: 12px;
      overflow: hidden;
    }
    
    .product-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
    }
    
    .product-card.out-of-stock {
      opacity: 0.7;
    }
    
    .product-image-container {
      position: relative;
      height: 200px;
      overflow: hidden;
    }
    
    .product-image {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.3s ease;
    }
    
    .product-card:hover .product-image {
      transform: scale(1.05);
    }
    
    .out-of-stock-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.6);
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-weight: bold;
      font-size: 1.2em;
    }
    
    .pre-order-badge {
      position: absolute;
      top: 8px;
      right: 8px;
    }
    
    .product-content {
      flex: 1;
      padding: 16px;
    }
    
    .product-name {
      margin: 0 0 8px 0;
      font-size: 1.1em;
      font-weight: 600;
      color: #333;
      line-height: 1.3;
    }
    
    .product-description {
      color: #666;
      font-size: 0.9em;
      line-height: 1.4;
      margin-bottom: 12px;
    }
    
    .product-rating {
      display: flex;
      align-items: center;
      margin-bottom: 12px;
    }
    
    .star-icon {
      color: #ffc107;
      font-size: 18px;
      margin-right: 4px;
    }
    
    .review-count {
      color: #666;
      font-size: 0.9em;
      margin-left: 4px;
    }
    
    .product-price {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 12px;
    }
    
    .price {
      font-size: 1.3em;
      font-weight: bold;
      color: #2e7d32;
    }
    
    .low-stock {
      color: #f57c00;
      font-size: 0.9em;
      font-weight: 500;
    }
    
    .product-category {
      margin-bottom: 16px;
    }
    
    .product-actions {
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    
    .add-to-cart-btn, .pre-order-btn {
      width: 100%;
      height: 40px;
    }
    
    .out-of-stock-btn {
      width: 100%;
      height: 40px;
    }
    
    .notify-btn {
      width: 100%;
    }
    
    .availability-text {
      text-align: center;
      color: #666;
      font-size: 0.9em;
      margin: 0;
    }
    
    @media (max-width: 768px) {
      .product-image-container {
        height: 150px;
      }
      
      .product-name {
        font-size: 1em;
      }
      
      .price {
        font-size: 1.2em;
      }
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductCardComponent {
  @Input() product!: Product;
  @Output() addToCartEvent = new EventEmitter<Product>();
  @Output() notifyWhenAvailableEvent = new EventEmitter<Product>();
  
  addToCart(): void {
    this.addToCartEvent.emit(this.product);
  }
  
  notifyWhenAvailable(): void {
    this.notifyWhenAvailableEvent.emit(this.product);
  }
} 