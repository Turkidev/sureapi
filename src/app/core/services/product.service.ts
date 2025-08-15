import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product, ProductFilters } from '@core/models/product.interface';
import { MockDataService } from './mock-data.service';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private http = inject(HttpClient);
  private mockDataService = inject(MockDataService);
  private readonly API_URL = 'http://localhost:5000/api';

  getProducts(filters?: ProductFilters): Observable<Product[]> {
    // For now, use mock data. In production, this would call the API
    return this.mockDataService.getProducts();
    
    // TODO: Uncomment when backend is ready
    /*
    let params = new HttpParams();
    
    if (filters) {
      if (filters.category) {
        params = params.set('category', filters.category);
      }
      if (filters.priceRange) {
        params = params.set('minPrice', filters.priceRange[0].toString());
        params = params.set('maxPrice', filters.priceRange[1].toString());
      }
      if (filters.inStock) {
        params = params.set('inStock', 'true');
      }
      if (filters.rating) {
        params = params.set('minRating', filters.rating.toString());
      }
      if (filters.searchTerm) {
        params = params.set('search', filters.searchTerm);
      }
    }

    return this.http.get<Product[]>(`${this.API_URL}/products`, { params });
    */
  }

  getProductById(id: string): Observable<Product> {
    return this.mockDataService.getProductById(id) as Observable<Product>;
  }

  getProductsByCategory(category: string): Observable<Product[]> {
    return this.mockDataService.getProducts();
  }

  searchProducts(query: string): Observable<Product[]> {
    return this.mockDataService.searchProducts(query);
  }

  getFeaturedProducts(): Observable<Product[]> {
    return this.mockDataService.getProducts();
  }

  getRelatedProducts(productId: string): Observable<Product[]> {
    return this.mockDataService.getProducts();
  }

  getCategories(): Observable<string[]> {
    return this.mockDataService.getCategories();
  }
} 