import { Routes } from '@angular/router';
import { authGuard, checkoutGuard, guestGuard } from '@core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/products',
    pathMatch: 'full'
  },
  {
    path: 'products',
    loadComponent: () => import('@features/products/products.component').then(m => m.ProductsComponent),
    title: 'Products'
  },
  {
    path: 'cart',
    loadComponent: () => import('@features/cart/cart.component').then(m => m.CartComponent),
    title: 'Shopping Cart'
  },
  {
    path: 'checkout',
    loadComponent: () => import('@features/checkout/checkout.component').then(m => m.CheckoutComponent),
    canActivate: [checkoutGuard],
    title: 'Checkout'
  },
  {
    path: 'login',
    loadComponent: () => import('@features/user-account/login/login.component').then(m => m.LoginComponent),
    canActivate: [guestGuard],
    title: 'Login'
  },
  {
    path: 'register',
    loadComponent: () => import('@features/user-account/register/register.component').then(m => m.RegisterComponent),
    canActivate: [guestGuard],
    title: 'Register'
  },
  {
    path: 'profile',
    loadComponent: () => import('@features/user-account/profile/profile.component').then(m => m.ProfileComponent),
    canActivate: [authGuard],
    title: 'Profile'
  },
  {
    path: '**',
    redirectTo: '/products'
  }
];
