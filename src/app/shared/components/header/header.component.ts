import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatBadgeModule } from '@angular/material/badge';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '@core/services/auth.service';
import { ShoppingCartStore } from '@core/stores/shopping-cart.store';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatBadgeModule,
    MatMenuModule,
    MatDividerModule
  ],
  template: `
    <mat-toolbar color="primary" class="header">
      <div class="header-content">
        <!-- Logo and Brand -->
        <div class="brand">
          <button mat-button routerLink="/" class="brand-button">
            <mat-icon>store</mat-icon>
            <span class="brand-text">SURE Store</span>
          </button>
        </div>

        <!-- Navigation -->
        <nav class="nav-links">
          <button mat-button routerLink="/products" routerLinkActive="active">
            Products
          </button>
          <button mat-button routerLink="/categories" routerLinkActive="active">
            Categories
          </button>
          <button mat-button routerLink="/deals" routerLinkActive="active">
            Deals
          </button>
        </nav>

        <!-- Right Side Actions -->
        <div class="header-actions">
          <!-- Search -->
          <button mat-icon-button class="search-btn">
            <mat-icon>search</mat-icon>
          </button>

          <!-- Cart -->
          <button mat-icon-button 
                  routerLink="/cart" 
                  class="cart-btn"
                  [matBadge]="cartStore.itemCount()"
                  matBadgeColor="accent"
                  [matBadgeHidden]="cartStore.itemCount() === 0">
            <mat-icon>shopping_cart</mat-icon>
          </button>

          <!-- User Menu -->
          @if (authService.isAuthenticated()) {
            <button mat-icon-button [matMenuTriggerFor]="userMenu" class="user-btn">
              <mat-icon>account_circle</mat-icon>
            </button>
            <mat-menu #userMenu="matMenu">
              <button mat-menu-item routerLink="/profile">
                <mat-icon>person</mat-icon>
                <span>Profile</span>
              </button>
              <button mat-menu-item routerLink="/orders">
                <mat-icon>receipt</mat-icon>
                <span>Orders</span>
              </button>
              <button mat-menu-item routerLink="/wishlist">
                <mat-icon>favorite</mat-icon>
                <span>Wishlist</span>
              </button>
              <mat-divider></mat-divider>
              <button mat-menu-item (click)="logout()">
                <mat-icon>logout</mat-icon>
                <span>Logout</span>
              </button>
            </mat-menu>
          } @else {
            <button mat-button routerLink="/login" class="login-btn">
              Login
            </button>
            <button mat-raised-button 
                    color="accent" 
                    routerLink="/register" 
                    class="register-btn">
              Register
            </button>
          }
        </div>
      </div>
    </mat-toolbar>
  `,
  styles: [`
    .header {
      position: sticky;
      top: 0;
      z-index: 1000;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }

    .header-content {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      max-width: 1400px;
      margin: 0 auto;
      padding: 0 24px;
    }

    .brand {
      display: flex;
      align-items: center;
    }

    .brand-button {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 1.2em;
      font-weight: 600;
      color: white;
      text-decoration: none;
    }

    .brand-text {
      font-family: 'Inter', sans-serif;
    }

    .nav-links {
      display: flex;
      gap: 8px;
    }

    .nav-links button {
      color: rgba(255, 255, 255, 0.9);
      font-weight: 500;
    }

    .nav-links button:hover {
      color: white;
      background: rgba(255, 255, 255, 0.1);
    }

    .nav-links button.active {
      color: white;
      background: rgba(255, 255, 255, 0.2);
    }

    .header-actions {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .search-btn, .cart-btn, .user-btn {
      color: rgba(255, 255, 255, 0.9);
    }

    .search-btn:hover, .cart-btn:hover, .user-btn:hover {
      color: white;
      background: rgba(255, 255, 255, 0.1);
    }

    .login-btn {
      color: rgba(255, 255, 255, 0.9);
      font-weight: 500;
    }

    .login-btn:hover {
      color: white;
      background: rgba(255, 255, 255, 0.1);
    }

    .register-btn {
      font-weight: 500;
    }

    @media (max-width: 768px) {
      .header-content {
        padding: 0 16px;
      }

      .nav-links {
        display: none;
      }

      .brand-text {
        display: none;
      }

      .header-actions {
        gap: 4px;
      }

      .login-btn, .register-btn {
        display: none;
      }
    }

    @media (max-width: 480px) {
      .header-content {
        padding: 0 12px;
      }
    }
  `]
})
export class HeaderComponent {
  authService = inject(AuthService);
  cartStore = inject(ShoppingCartStore);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);

  logout(): void {
    this.authService.logout();
    this.snackBar.open('Successfully logged out', 'Close', {
      duration: 3000,
      horizontalPosition: 'end',
      verticalPosition: 'top'
    });
    this.router.navigate(['/']);
  }
} 