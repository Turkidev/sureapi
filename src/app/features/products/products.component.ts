import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSliderModule } from '@angular/material/slider';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { ProductCardComponent } from '@shared/components/product-card/product-card.component';
import { ProductService } from '@core/services/product.service';
import { ShoppingCartStore } from '@core/stores/shopping-cart.store';
import { Product, ProductFilters } from '@core/models/product.interface';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [
    CommonModule,
    MatGridListModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatSliderModule,
    MatCheckboxModule,
    MatProgressSpinnerModule,
    FormsModule,
    ReactiveFormsModule,
    ProductCardComponent
  ],
  template: `
    <div class="products-container">
      <!-- Filters Section -->
      <mat-card class="filters-card">
        <mat-card-header>
          <mat-card-title>Filters</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <form [formGroup]="filtersForm" (ngSubmit)="applyFilters()">
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Search Products</mat-label>
              <input matInput formControlName="searchTerm" placeholder="Search by name or description">
              <mat-icon matSuffix>search</mat-icon>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Category</mat-label>
              <mat-select formControlName="category">
                <mat-option value="">All Categories</mat-option>
                @for (category of categories(); track category) {
                  <mat-option [value]="category">{{ category }}</mat-option>
                }
              </mat-select>
            </mat-form-field>

            <div class="price-range">
              <label>Price Range</label>
              <mat-slider [min]="0" [max]="1000" [step]="10" [discrete]="true">
                <input matSliderStartThumb [(ngModel)]="priceRangeStart" [ngModelOptions]="{standalone: true}" (valueChange)="updatePriceRange()">
                <input matSliderEndThumb [(ngModel)]="priceRangeEnd" [ngModelOptions]="{standalone: true}" (valueChange)="updatePriceRange()">
              </mat-slider>
              <div class="price-labels">
                <span>{{ priceRangeStart | currency }}</span>
                <span>{{ priceRangeEnd | currency }}</span>
              </div>
            </div>

            <mat-checkbox formControlName="inStock" class="full-width">
              In Stock Only
            </mat-checkbox>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Minimum Rating</mat-label>
              <mat-select formControlName="rating">
                <mat-option value="0">Any Rating</mat-option>
                <mat-option value="4">4+ Stars</mat-option>
                <mat-option value="3">3+ Stars</mat-option>
                <mat-option value="2">2+ Stars</mat-option>
              </mat-select>
            </mat-form-field>

            <div class="filter-actions">
              <button mat-raised-button color="primary" type="submit">
                Apply Filters
              </button>
              <button mat-stroked-button type="button" (click)="clearFilters()">
                Clear All
              </button>
            </div>
          </form>
        </mat-card-content>
      </mat-card>

      <!-- Products Section -->
      <div class="products-section">
        <div class="products-header">
          <h2>Products</h2>
          <div class="products-count">
            @if (loading()) {
              <mat-spinner diameter="20"></mat-spinner>
            } @else {
              <span>{{ filteredProducts().length }} products found</span>
            }
          </div>
        </div>

        @if (loading()) {
          <div class="loading-container">
            <mat-spinner diameter="50"></mat-spinner>
            <p>Loading products...</p>
          </div>
        } @else if (error()) {
          <mat-card class="error-card">
            <mat-card-content>
              <mat-icon color="warn">error</mat-icon>
              <p>{{ error() }}</p>
              <button mat-raised-button color="primary" (click)="loadProducts()">
                Try Again
              </button>
            </mat-card-content>
          </mat-card>
        } @else {
          <div class="products-grid">
            @for (product of filteredProducts(); track product.id; let idx = $index, isOdd = $odd) {
              <div class="product-item" [class.highlight]="isOdd">
                <app-product-card 
                  [product]="product" 
                  (addToCartEvent)="addToCart($event)"
                  (notifyWhenAvailableEvent)="notifyWhenAvailable($event)">
                </app-product-card>
              </div>
            } @empty {
              <div class="empty-products">
                <mat-icon>inventory_2</mat-icon>
                <h3>No products found</h3>
                <p>Try adjusting your filters or search terms</p>
                <button mat-raised-button color="primary" (click)="clearFilters()">
                  Clear Filters
                </button>
              </div>
            }
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .products-container {
      display: grid;
      grid-template-columns: 300px 1fr;
      gap: 24px;
      padding: 24px;
      max-width: 1400px;
      margin: 0 auto;
    }

    .filters-card {
      height: fit-content;
      position: sticky;
      top: 24px;
    }

    .filters-card mat-card-content {
      padding: 16px;
    }

    .full-width {
      width: 100%;
      margin-bottom: 16px;
    }

    .price-range {
      margin-bottom: 16px;
    }

    .price-range label {
      display: block;
      margin-bottom: 8px;
      font-weight: 500;
    }

    .price-labels {
      display: flex;
      justify-content: space-between;
      margin-top: 8px;
      font-size: 0.9em;
      color: #666;
    }

    .filter-actions {
      display: flex;
      gap: 8px;
      margin-top: 16px;
    }

    .filter-actions button {
      flex: 1;
    }

    .products-section {
      min-height: 400px;
    }

    .products-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
    }

    .products-header h2 {
      margin: 0;
      color: #333;
    }

    .products-count {
      display: flex;
      align-items: center;
      gap: 8px;
      color: #666;
    }

    .loading-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 60px 20px;
      text-align: center;
    }

    .loading-container p {
      margin-top: 16px;
      color: #666;
    }

    .error-card {
      text-align: center;
      padding: 40px 20px;
    }

    .error-card mat-icon {
      font-size: 48px;
      width: 48px;
      height: 48px;
      margin-bottom: 16px;
    }

    .products-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 24px;
    }

    .product-item {
      transition: transform 0.2s ease;
    }

    .product-item.highlight {
      background: rgba(33, 150, 243, 0.05);
    }

    .empty-products {
      grid-column: 1 / -1;
      text-align: center;
      padding: 60px 20px;
    }

    .empty-products mat-icon {
      font-size: 64px;
      width: 64px;
      height: 64px;
      color: #ccc;
      margin-bottom: 16px;
    }

    .empty-products h3 {
      margin: 0 0 8px 0;
      color: #333;
    }

    .empty-products p {
      margin: 0 0 24px 0;
      color: #666;
    }

    @media (max-width: 1024px) {
      .products-container {
        grid-template-columns: 1fr;
      }

      .filters-card {
        position: static;
      }
    }

    @media (max-width: 768px) {
      .products-container {
        padding: 16px;
      }

      .products-grid {
        grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
        gap: 16px;
      }

      .products-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 8px;
      }
    }
  `]
})
export class ProductsComponent implements OnInit {
  private productService = inject(ProductService);
  private cartStore = inject(ShoppingCartStore);
  private snackBar = inject(MatSnackBar);
  private fb = inject(FormBuilder);

  // Signals
  products = signal<Product[]>([]);
  categories = signal<string[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  // Price range properties
  priceRangeStart = 0;
  priceRangeEnd = 1000;

  // Computed values
  filteredProducts = computed(() => this.products());

  // Form
  filtersForm: FormGroup;

  constructor() {
    this.filtersForm = this.fb.group({
      searchTerm: [''],
      category: [''],
      inStock: [false],
      rating: [0]
    });
  }

  ngOnInit(): void {
    this.loadProducts();
    this.loadCategories();
  }

  updatePriceRange(): void {
    // This method is called when the price range slider changes
    // You can add filtering logic here if needed
  }

  loadProducts(): void {
    this.loading.set(true);
    this.error.set(null);

    const filters = this.filtersForm.value as ProductFilters;
    filters.priceRange = [this.priceRangeStart, this.priceRangeEnd];
    
    this.productService.getProducts(filters).subscribe({
      next: (products) => {
        this.products.set(products);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set('Failed to load products. Please try again.');
        this.loading.set(false);
      }
    });
  }

  loadCategories(): void {
    this.productService.getCategories().subscribe({
      next: (categories) => this.categories.set(categories),
      error: () => this.categories.set([])
    });
  }

  applyFilters(): void {
    this.loadProducts();
  }

  clearFilters(): void {
    this.filtersForm.reset({
      searchTerm: '',
      category: '',
      inStock: false,
      rating: 0
    });
    this.priceRangeStart = 0;
    this.priceRangeEnd = 1000;
    this.loadProducts();
  }

  addToCart(product: Product): void {
    this.cartStore.addItem(product);
    this.snackBar.open(`${product.name} added to cart`, 'Close', {
      duration: 3000,
      horizontalPosition: 'end',
      verticalPosition: 'top'
    });
  }

  notifyWhenAvailable(product: Product): void {
    this.snackBar.open(`You'll be notified when ${product.name} is available`, 'Close', {
      duration: 3000,
      horizontalPosition: 'end',
      verticalPosition: 'top'
    });
  }
} 