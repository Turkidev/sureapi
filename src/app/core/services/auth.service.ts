import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { catchError, tap, switchMap, map } from 'rxjs/operators';
import { User, LoginCredentials, RegisterData, AuthState } from '@core/models/user.interface';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private platformId = inject(PLATFORM_ID);
  private readonly API_URL = 'http://localhost:5000/api';
  
  private authState = new BehaviorSubject<AuthState>({
    user: null,
    isAuthenticated: false,
    loading: false,
    error: null,
    token: this.getTokenFromStorage()
  });

  authState$ = this.authState.asObservable();

  constructor() {
    this.initializeAuth();
  }

  private initializeAuth(): void {
    const token = this.getTokenFromStorage();
    if (token) {
      this.validateToken(token).subscribe({
        next: (user) => {
          this.updateAuthState({ user, isAuthenticated: true, token });
        },
        error: () => {
          this.logout();
        }
      });
    }
  }

  login(credentials: LoginCredentials): Observable<User> {
    this.updateAuthState({ loading: true, error: null });
    
    return this.http.post<{ user: User; token: string }>(`${this.API_URL}/auth/login`, credentials).pipe(
      tap(response => {
        this.setTokenInStorage(response.token);
        this.updateAuthState({
          user: response.user,
          isAuthenticated: true,
          token: response.token,
          loading: false
        });
      }),
      map(response => response.user),
      catchError(this.handleError)
    );
  }

  register(data: RegisterData): Observable<User> {
    this.updateAuthState({ loading: true, error: null });
    
    return this.http.post<{ user: User; token: string }>(`${this.API_URL}/auth/register`, data).pipe(
      tap(response => {
        this.setTokenInStorage(response.token);
        this.updateAuthState({
          user: response.user,
          isAuthenticated: true,
          token: response.token,
          loading: false
        });
      }),
      map(response => response.user),
      catchError(this.handleError)
    );
  }

  logout(): void {
    this.removeTokenFromStorage();
    this.updateAuthState({
      user: null,
      isAuthenticated: false,
      token: null,
      error: null
    });
  }

  refreshToken(): Observable<string> {
    const refreshToken = this.getRefreshTokenFromStorage();
    if (!refreshToken) {
      return throwError(() => new Error('No refresh token available'));
    }

    return this.http.post<{ token: string }>(`${this.API_URL}/auth/refresh`, { refreshToken }).pipe(
      tap(response => {
        this.setTokenInStorage(response.token);
        this.updateAuthState({ token: response.token });
      }),
      switchMap(response => [response.token])
    );
  }

  isAuthenticated(): boolean {
    return this.authState.value.isAuthenticated;
  }

  getToken(): string | null {
    return this.authState.value.token;
  }

  getCurrentUser(): User | null {
    return this.authState.value.user;
  }

  private validateToken(token: string): Observable<User> {
    return this.http.get<User>(`${this.API_URL}/auth/validate`);
  }

  private updateAuthState(updates: Partial<AuthState>): void {
    this.authState.next({ ...this.authState.value, ...updates });
  }

  private setTokenInStorage(token: string): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('auth_token', token);
    }
  }

  private getTokenFromStorage(): string | null {
    if (isPlatformBrowser(this.platformId)) {
      return localStorage.getItem('auth_token');
    }
    return null;
  }

  private getRefreshTokenFromStorage(): string | null {
    if (isPlatformBrowser(this.platformId)) {
      return localStorage.getItem('refresh_token');
    }
    return null;
  }

  private removeTokenFromStorage(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('refresh_token');
    }
  }

  private handleError = (error: HttpErrorResponse): Observable<never> => {
    let errorMessage = 'An error occurred';
    
    if (error.error instanceof ErrorEvent) {
      errorMessage = error.error.message;
    } else {
      errorMessage = error.error?.message || error.statusText;
    }

    this.updateAuthState({ loading: false, error: errorMessage });
    return throwError(() => new Error(errorMessage));
  };
} 