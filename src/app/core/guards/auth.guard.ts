import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '@core/services/auth.service';
import { ShoppingCartStore } from '@core/stores/shopping-cart.store';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  
  if (authService.isAuthenticated()) {
    return true;
  }
  
  router.navigate(['/login'], { 
    queryParams: { returnUrl: state.url } 
  });
  return false;
};

export const checkoutGuard: CanActivateFn = (route, state) => {
  const cartStore = inject(ShoppingCartStore);
  const router = inject(Router);
  
  if (cartStore.hasItems()) {
    return true;
  }
  
  router.navigate(['/cart']);
  return false;
};

export const guestGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  
  if (!authService.isAuthenticated()) {
    return true;
  }
  
  router.navigate(['/']);
  return false;
}; 