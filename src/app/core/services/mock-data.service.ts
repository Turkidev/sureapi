import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { Product } from '@core/models/product.interface';

@Injectable({
  providedIn: 'root'
})
export class MockDataService {
  private mockProducts: Product[] = [
    {
      id: '1',
      name: 'Wireless Bluetooth Headphones',
      description: 'High-quality wireless headphones with noise cancellation and 30-hour battery life.',
      price: 129.99,
      imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop',
      category: 'Electronics',
      inStock: true,
      stockCount: 15,
      isPreOrder: false,
      rating: 4.5,
      reviewCount: 128,
      tags: ['wireless', 'bluetooth', 'noise-cancelling'],
      specifications: {
        'Battery Life': '30 hours',
        'Connectivity': 'Bluetooth 5.0',
        'Weight': '250g'
      },
      createdAt: new Date('2024-01-15'),
      updatedAt: new Date('2024-01-15')
    },
    {
      id: '2',
      name: 'Smart Fitness Watch',
      description: 'Advanced fitness tracking with heart rate monitoring and GPS capabilities.',
      price: 299.99,
      imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop',
      category: 'Electronics',
      inStock: true,
      stockCount: 8,
      isPreOrder: false,
      rating: 4.8,
      reviewCount: 256,
      tags: ['fitness', 'smartwatch', 'health'],
      specifications: {
        'Display': '1.4" AMOLED',
        'Battery Life': '7 days',
        'Water Resistance': '5ATM'
      },
      createdAt: new Date('2024-01-10'),
      updatedAt: new Date('2024-01-10')
    },
    {
      id: '3',
      name: 'Premium Coffee Maker',
      description: 'Professional-grade coffee maker with programmable settings and thermal carafe.',
      price: 199.99,
      imageUrl: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400&h=300&fit=crop',
      category: 'Home & Kitchen',
      inStock: false,
      stockCount: 0,
      isPreOrder: true,
      availableDate: new Date('2024-02-15'),
      rating: 4.6,
      reviewCount: 89,
      tags: ['coffee', 'kitchen', 'appliance'],
      specifications: {
        'Capacity': '12 cups',
        'Programmable': 'Yes',
        'Warranty': '2 years'
      },
      createdAt: new Date('2024-01-05'),
      updatedAt: new Date('2024-01-05')
    },
    {
      id: '4',
      name: 'Ergonomic Office Chair',
      description: 'Comfortable office chair with adjustable lumbar support and breathable mesh back.',
      price: 349.99,
      imageUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop',
      category: 'Furniture',
      inStock: true,
      stockCount: 3,
      isPreOrder: false,
      rating: 4.7,
      reviewCount: 67,
      tags: ['office', 'ergonomic', 'comfortable'],
      specifications: {
        'Weight Capacity': '300 lbs',
        'Adjustments': '8-way',
        'Material': 'Mesh'
      },
      createdAt: new Date('2024-01-12'),
      updatedAt: new Date('2024-01-12')
    },
    {
      id: '5',
      name: 'Portable Bluetooth Speaker',
      description: 'Waterproof portable speaker with 360-degree sound and 20-hour battery life.',
      price: 89.99,
      imageUrl: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=300&fit=crop',
      category: 'Electronics',
      inStock: true,
      stockCount: 25,
      isPreOrder: false,
      rating: 4.3,
      reviewCount: 156,
      tags: ['portable', 'bluetooth', 'waterproof'],
      specifications: {
        'Battery Life': '20 hours',
        'Water Resistance': 'IPX7',
        'Connectivity': 'Bluetooth 5.0'
      },
      createdAt: new Date('2024-01-08'),
      updatedAt: new Date('2024-01-08')
    },
    {
      id: '6',
      name: 'Stainless Steel Cookware Set',
      description: 'Professional 10-piece cookware set with non-stick coating and dishwasher safe.',
      price: 179.99,
      imageUrl: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop',
      category: 'Home & Kitchen',
      inStock: false,
      stockCount: 0,
      isPreOrder: false,
      rating: 4.4,
      reviewCount: 203,
      tags: ['cookware', 'kitchen', 'stainless-steel'],
      specifications: {
        'Pieces': '10',
        'Material': 'Stainless Steel',
        'Dishwasher Safe': 'Yes'
      },
      createdAt: new Date('2024-01-03'),
      updatedAt: new Date('2024-01-03')
    }
  ];

  getProducts(): Observable<Product[]> {
    return of(this.mockProducts).pipe(delay(500)); // Simulate API delay
  }

  getCategories(): Observable<string[]> {
    const categories = [...new Set(this.mockProducts.map(p => p.category))];
    return of(categories).pipe(delay(200));
  }

  searchProducts(query: string): Observable<Product[]> {
    const filtered = this.mockProducts.filter(p => 
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.description.toLowerCase().includes(query.toLowerCase())
    );
    return of(filtered).pipe(delay(300));
  }

  getProductById(id: string): Observable<Product | undefined> {
    const product = this.mockProducts.find(p => p.id === id);
    return of(product).pipe(delay(200));
  }
} 