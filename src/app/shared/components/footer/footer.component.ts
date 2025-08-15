import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, MatToolbarModule],
  template: `
    <footer class="footer">
      <div class="footer-content">
        <div class="footer-section">
          <h3>SURE Store</h3>
          <p>Your trusted online shopping destination</p>
        </div>
        <div class="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a routerLink="/products">Products</a></li>
            <li><a routerLink="/about">About Us</a></li>
            <li><a routerLink="/contact">Contact</a></li>
            <li><a routerLink="/help">Help Center</a></li>
          </ul>
        </div>
        <div class="footer-section">
          <h4>Customer Service</h4>
          <ul>
            <li><a routerLink="/shipping">Shipping Info</a></li>
            <li><a routerLink="/returns">Returns</a></li>
            <li><a routerLink="/privacy">Privacy Policy</a></li>
            <li><a routerLink="/terms">Terms of Service</a></li>
          </ul>
        </div>
        <div class="footer-section">
          <h4>Connect With Us</h4>
          <div class="social-links">
            <a href="#" aria-label="Facebook">Facebook</a>
            <a href="#" aria-label="Twitter">Twitter</a>
            <a href="#" aria-label="Instagram">Instagram</a>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2024 SURE Store. All rights reserved.</p>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background: #f5f5f5;
      margin-top: auto;
      border-top: 1px solid #e0e0e0;
    }

    .footer-content {
      max-width: 1400px;
      margin: 0 auto;
      padding: 40px 24px;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 32px;
    }

    .footer-section h3 {
      color: #333;
      margin: 0 0 12px 0;
      font-size: 1.3em;
    }

    .footer-section h4 {
      color: #333;
      margin: 0 0 16px 0;
      font-size: 1.1em;
    }

    .footer-section p {
      color: #666;
      line-height: 1.6;
      margin: 0;
    }

    .footer-section ul {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .footer-section ul li {
      margin-bottom: 8px;
    }

    .footer-section ul li a {
      color: #666;
      text-decoration: none;
      transition: color 0.2s ease;
    }

    .footer-section ul li a:hover {
      color: #333;
    }

    .social-links {
      display: flex;
      gap: 16px;
    }

    .social-links a {
      color: #666;
      text-decoration: none;
      transition: color 0.2s ease;
    }

    .social-links a:hover {
      color: #333;
    }

    .footer-bottom {
      border-top: 1px solid #e0e0e0;
      padding: 20px 24px;
      text-align: center;
    }

    .footer-bottom p {
      color: #666;
      margin: 0;
    }

    @media (max-width: 768px) {
      .footer-content {
        padding: 24px 16px;
        grid-template-columns: 1fr;
        gap: 24px;
      }

      .footer-bottom {
        padding: 16px;
      }
    }
  `]
})
export class FooterComponent {} 