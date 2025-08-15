# SURE Store - Angular 17 E-commerce Application

A modern, high-performance e-commerce application built with Angular 17, featuring standalone components, signals-based state management, and the latest Angular features.

## 🚀 Features

### Core Features
- **Standalone Components**: Modern Angular 17 architecture with no NgModules
- **Signal-based State Management**: Reactive state management using Angular signals
- **New Control Flow Syntax**: @if, @for, @switch directives for cleaner templates
- **TypeScript Strict Mode**: Enhanced type safety throughout the application
- **Material Design**: Beautiful, accessible UI components
- **Responsive Design**: Mobile-first approach with CSS Grid and Flexbox

### E-commerce Features
- **Product Catalog**: Browse products with advanced filtering and search
- **Shopping Cart**: Signal-based cart with real-time updates
- **Checkout Process**: Multi-step checkout with form validation
- **User Authentication**: JWT-based authentication with route guards
- **Order Management**: Complete order lifecycle management

### Performance Features
- **Lazy Loading**: Route-based code splitting for optimal performance
- **Deferred Loading**: Load components only when needed
- **OnPush Change Detection**: Optimized change detection strategy
- **Bundle Optimization**: Minimal initial bundle size

## 🛠️ Technology Stack

- **Frontend**: Angular 17
- **UI Framework**: Angular Material
- **State Management**: Angular Signals + NgRx
- **Styling**: SCSS with CSS Grid/Flexbox
- **Build Tool**: Angular CLI with esbuild
- **Package Manager**: npm

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ecommerce-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:4200`

## 🏗️ Project Structure

```
src/
├── app/
│   ├── core/                    # Singleton services, guards, interceptors
│   │   ├── models/             # TypeScript interfaces
│   │   ├── services/           # Core services (Auth, Product, etc.)
│   │   ├── stores/             # Signal-based state stores
│   │   ├── interceptors/       # HTTP interceptors
│   │   └── guards/             # Route guards
│   ├── shared/                 # Shared components, pipes, directives
│   │   ├── components/         # Reusable UI components
│   │   └── validators/         # Custom form validators
│   ├── features/               # Feature modules by business domain
│   │   ├── products/           # Product catalog
│   │   ├── cart/               # Shopping cart
│   │   ├── checkout/           # Checkout process
│   │   └── user-account/       # User authentication & profile
│   ├── app.component.ts        # Root component
│   ├── app.config.ts           # Application configuration
│   └── app.routes.ts           # Application routes
├── styles.scss                 # Global styles
└── main.ts                     # Application entry point
```

## 🔧 Configuration

### TypeScript Configuration
The application uses strict TypeScript configuration with:
- Strict mode enabled
- Strict templates enabled
- Path mapping for clean imports
- Enhanced type checking

### Angular Configuration
- Standalone components by default
- Server-side rendering (SSR) enabled
- Optimized build configuration
- Material Design theme integration

## 🎨 Design System

### Color Palette
- **Primary**: Indigo (#3f51b5)
- **Accent**: Orange (#ff9800)
- **Warn**: Red (#f44336)
- **Success**: Green (#4caf50)

### Typography
- **Font Family**: Inter (Google Fonts)
- **Responsive**: Mobile-first approach
- **Accessibility**: WCAG 2.2 compliant

## 📱 Responsive Design

The application is fully responsive with breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Route Guards**: Protected routes with authentication checks
- **HTTP Interceptors**: Automatic token injection and refresh
- **Form Validation**: Client-side and server-side validation
- **XSS Protection**: Angular's built-in XSS protection

## 🚀 Performance Optimizations

### Bundle Size
- **Initial Load**: < 250KB
- **Lazy Loading**: Route-based code splitting
- **Tree Shaking**: Unused code elimination

### Core Web Vitals
- **LCP**: < 2.5 seconds
- **INP**: < 200 milliseconds
- **CLS**: < 0.1

## 🧪 Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run e2e

# Test coverage
npm run test:coverage
```

## 📦 Build & Deployment

### Development Build
```bash
npm run build
```

### Production Build
```bash
npm run build --configuration=production
```

### Docker Deployment
```dockerfile
FROM node:20.14.0-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build -- --configuration=production

FROM nginxinc/nginx-unprivileged:alpine3.20 AS runner
USER nginx
COPY nginx.conf /etc/nginx/nginx.conf
COPY --chown=nginx:nginx --from=builder /app/dist/*/browser /usr/share/nginx/html
EXPOSE 8080
ENTRYPOINT ["nginx", "-c", "/etc/nginx/nginx.conf"]
CMD ["-g", "daemon off;"]
```

## 🔗 API Integration

The application is designed to integrate with the SURE Store .NET Web API:

- **Base URL**: `http://localhost:5000/api`
- **Authentication**: JWT Bearer tokens
- **CORS**: Configured for cross-origin requests
- **Error Handling**: Comprehensive error handling and user feedback

## 📚 Key Angular 17 Features Used

### Standalone Components
```typescript
@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, MatCardModule],
  changeDetection: ChangeDetectionStrategy.OnPush
})
```

### New Control Flow
```html
@if (product.inStock) {
  <button>Add to Cart</button>
} @else {
  <button disabled>Out of Stock</button>
}

@for (item of cartItems; track item.id) {
  <app-cart-item [item]="item" />
} @empty {
  <p>Cart is empty</p>
}
```

### Signals
```typescript
export class ShoppingCartStore {
  readonly #cartItems = signal<CartItem[]>([]);
  readonly itemCount = computed(() => this.#cartItems().length);
  readonly totalAmount = computed(() => 
    this.#cartItems().reduce((sum, item) => sum + item.price, 0)
  );
}
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

## 🗺️ Roadmap

- [ ] PWA support
- [ ] Advanced search with Elasticsearch
- [ ] Real-time inventory updates
- [ ] Multi-language support
- [ ] Advanced analytics dashboard
- [ ] Mobile app (React Native)
- [ ] AI-powered product recommendations

---

Built with ❤️ using Angular 17
