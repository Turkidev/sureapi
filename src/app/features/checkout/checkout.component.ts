import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ShoppingCartStore } from '@core/stores/shopping-cart.store';
import { addressValidator, creditCardValidator, expiryDateValidator, cvvValidator } from '@shared/validators/custom-validators';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatCheckboxModule,
    FormsModule,
    ReactiveFormsModule
  ],
  template: `
    <div class="checkout-container">
      <div class="checkout-header">
        <h1>Checkout</h1>
        <p>Complete your purchase</p>
      </div>

      <div class="checkout-content">
        <!-- Checkout Form -->
        <mat-card class="checkout-form">
          <mat-card-header>
            <mat-card-title>Order Information</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <form [formGroup]="checkoutForm" (ngSubmit)="submitOrder()">
              <!-- Shipping Information -->
              <div class="form-section">
                <h3>Shipping Information</h3>
                <div class="form-row">
                  <mat-form-field appearance="outline">
                    <mat-label>First Name</mat-label>
                    <input matInput formControlName="firstName" required>
                    @if (checkoutForm.get('firstName')?.invalid && checkoutForm.get('firstName')?.touched) {
                      <mat-error>First name is required</mat-error>
                    }
                  </mat-form-field>
                  <mat-form-field appearance="outline">
                    <mat-label>Last Name</mat-label>
                    <input matInput formControlName="lastName" required>
                    @if (checkoutForm.get('lastName')?.invalid && checkoutForm.get('lastName')?.touched) {
                      <mat-error>Last name is required</mat-error>
                    }
                  </mat-form-field>
                </div>
                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Email</mat-label>
                  <input matInput formControlName="email" type="email" required>
                  @if (checkoutForm.get('email')?.invalid && checkoutForm.get('email')?.touched) {
                    <mat-error>Please enter a valid email address</mat-error>
                  }
                </mat-form-field>
                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Phone</mat-label>
                  <input matInput formControlName="phone" required>
                  @if (checkoutForm.get('phone')?.invalid && checkoutForm.get('phone')?.touched) {
                    <mat-error>Please enter a valid phone number</mat-error>
                  }
                </mat-form-field>
                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Street Address</mat-label>
                  <input matInput formControlName="street" required>
                  @if (checkoutForm.get('street')?.invalid && checkoutForm.get('street')?.touched) {
                    <mat-error>Street address is required</mat-error>
                  }
                </mat-form-field>
                <div class="form-row">
                  <mat-form-field appearance="outline">
                    <mat-label>City</mat-label>
                    <input matInput formControlName="city" required>
                    @if (checkoutForm.get('city')?.invalid && checkoutForm.get('city')?.touched) {
                      <mat-error>City is required</mat-error>
                    }
                  </mat-form-field>
                  <mat-form-field appearance="outline">
                    <mat-label>State</mat-label>
                    <input matInput formControlName="state" required>
                    @if (checkoutForm.get('state')?.invalid && checkoutForm.get('state')?.touched) {
                      <mat-error>State is required</mat-error>
                    }
                  </mat-form-field>
                  <mat-form-field appearance="outline">
                    <mat-label>ZIP Code</mat-label>
                    <input matInput formControlName="zipCode" required>
                    @if (checkoutForm.get('zipCode')?.invalid && checkoutForm.get('zipCode')?.touched) {
                      <mat-error>Please enter a valid ZIP code</mat-error>
                    }
                  </mat-form-field>
                </div>
              </div>

              <!-- Payment Information -->
              <div class="form-section">
                <h3>Payment Information</h3>
                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Card Number</mat-label>
                  <input matInput formControlName="cardNumber" placeholder="1234 5678 9012 3456" required>
                  @if (checkoutForm.get('cardNumber')?.invalid && checkoutForm.get('cardNumber')?.touched) {
                    <mat-error>Please enter a valid card number</mat-error>
                  }
                </mat-form-field>
                <div class="form-row">
                  <mat-form-field appearance="outline">
                    <mat-label>Expiry Date</mat-label>
                    <input matInput formControlName="expiryDate" placeholder="MM/YY" required>
                    @if (checkoutForm.get('expiryDate')?.invalid && checkoutForm.get('expiryDate')?.touched) {
                      <mat-error>Please enter a valid expiry date</mat-error>
                    }
                  </mat-form-field>
                  <mat-form-field appearance="outline">
                    <mat-label>CVV</mat-label>
                    <input matInput formControlName="cvv" placeholder="123" required>
                    @if (checkoutForm.get('cvv')?.invalid && checkoutForm.get('cvv')?.touched) {
                      <mat-error>Please enter a valid CVV</mat-error>
                    }
                  </mat-form-field>
                </div>
              </div>

              <!-- Terms and Conditions -->
              <div class="form-section">
                <mat-checkbox formControlName="termsAccepted" required>
                  I agree to the Terms and Conditions and Privacy Policy
                </mat-checkbox>
                @if (checkoutForm.get('termsAccepted')?.invalid && checkoutForm.get('termsAccepted')?.touched) {
                  <div class="error-message">You must accept the terms and conditions</div>
                }
              </div>

              <!-- Submit Button -->
              <div class="form-actions">
                <button mat-stroked-button type="button" routerLink="/cart">
                  Back to Cart
                </button>
                <button mat-raised-button 
                        color="primary" 
                        type="submit"
                        [disabled]="checkoutForm.invalid || isSubmitting">
                  @if (isSubmitting) {
                    <ng-container>
                      <mat-icon>hourglass_empty</mat-icon>
                      Processing...
                    </ng-container>
                  } @else {
                    Place Order - {{ cartStore.totalAmount() | currency }}
                  }
                </button>
              </div>
            </form>
          </mat-card-content>
        </mat-card>

        <!-- Order Summary -->
        <mat-card class="order-summary">
          <mat-card-header>
            <mat-card-title>Order Summary</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <div class="summary-item">
              <span>Items ({{ cartStore.itemCount() }})</span>
              <span>{{ cartStore.subtotal() | currency }}</span>
            </div>
            <div class="summary-item">
              <span>Shipping</span>
              <span>{{ cartStore.shipping() | currency }}</span>
            </div>
            <div class="summary-item">
              <span>Tax</span>
              <span>{{ cartStore.tax() | currency }}</span>
            </div>
            @if (cartStore.discount() > 0) {
              <div class="summary-item discount">
                <span>Discount</span>
                <span>-{{ cartStore.discount() | currency }}</span>
              </div>
            }
            <div class="summary-item total">
              <span>Total</span>
              <span>{{ cartStore.totalAmount() | currency }}</span>
            </div>
          </mat-card-content>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .checkout-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 24px;
    }

    .checkout-header {
      text-align: center;
      margin-bottom: 32px;
    }

    .checkout-header h1 {
      margin: 0 0 8px 0;
      color: #333;
    }

    .checkout-header p {
      margin: 0;
      color: #666;
    }

    .checkout-content {
      display: grid;
      grid-template-columns: 1fr 350px;
      gap: 24px;
    }

    .checkout-form {
      min-height: 600px;
    }

    .form-section {
      margin-bottom: 32px;
    }

    .form-section h3 {
      margin: 0 0 16px 0;
      color: #333;
      font-size: 1.2em;
    }

    .form-row {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 16px;
    }

    .full-width {
      width: 100%;
    }

    .error-message {
      color: #f44336;
      font-size: 0.9em;
      margin-top: 8px;
    }

    .form-actions {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 32px;
      gap: 16px;
    }

    .form-actions button {
      min-width: 120px;
    }

    .order-summary {
      height: fit-content;
      position: sticky;
      top: 24px;
    }

    .summary-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 8px 0;
      border-bottom: 1px solid #f0f0f0;
    }

    .summary-item:last-of-type {
      border-bottom: none;
    }

    .summary-item.discount {
      color: #2e7d32;
      font-weight: 500;
    }

    .summary-item.total {
      font-size: 1.2em;
      font-weight: bold;
      color: #333;
      border-top: 2px solid #e0e0e0;
      margin-top: 8px;
      padding-top: 16px;
    }

    @media (max-width: 1024px) {
      .checkout-content {
        grid-template-columns: 1fr;
      }

      .order-summary {
        position: static;
      }
    }

    @media (max-width: 768px) {
      .checkout-container {
        padding: 16px;
      }

      .form-row {
        grid-template-columns: 1fr;
      }

      .form-actions {
        flex-direction: column;
      }

      .form-actions button {
        width: 100%;
      }
    }
  `]
})
export class CheckoutComponent {
  cartStore = inject(ShoppingCartStore);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);
  private fb = inject(FormBuilder);

  isSubmitting = false;

  checkoutForm: FormGroup = this.fb.group({
    firstName: ['', [Validators.required]],
    lastName: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required]],
    street: ['', [Validators.required]],
    city: ['', [Validators.required]],
    state: ['', [Validators.required]],
    zipCode: ['', [Validators.required, Validators.pattern(/^\d{5}(-\d{4})?$/)]],
    cardNumber: ['', [Validators.required, creditCardValidator()]],
    expiryDate: ['', [Validators.required, expiryDateValidator()]],
    cvv: ['', [Validators.required, cvvValidator()]],
    termsAccepted: [false, [Validators.requiredTrue]]
  });

  submitOrder(): void {
    if (this.checkoutForm.valid) {
      this.isSubmitting = true;
      
      // Simulate order processing
      setTimeout(() => {
        this.isSubmitting = false;
        this.cartStore.clearCart();
        this.snackBar.open('Order placed successfully!', 'Close', {
          duration: 5000,
          horizontalPosition: 'end',
          verticalPosition: 'top'
        });
        this.router.navigate(['/']);
      }, 2000);
    } else {
      this.markFormGroupTouched();
    }
  }

  private markFormGroupTouched(): void {
    Object.keys(this.checkoutForm.controls).forEach(key => {
      const control = this.checkoutForm.get(key);
      control?.markAsTouched();
    });
  }
} 