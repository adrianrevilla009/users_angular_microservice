import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../../../../environments/environment';
import { LoginRequest, RegisterRequest, TokenPair, User, ApiResponse } from '../../../core/models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly baseUrl = `${environment.apiUrl}/auth`;

  constructor(private readonly http: HttpClient) {}

  login(credentials: LoginRequest): Observable<TokenPair> {
    return this.http
      .post<ApiResponse<TokenPair>>(`${this.baseUrl}/login`, credentials)
      .pipe(map((res) => res.data));
  }

  register(data: RegisterRequest): Observable<{ id: string }> {
    return this.http
      .post<ApiResponse<{ id: string }>>(`${this.baseUrl}/register`, data)
      .pipe(map((res) => res.data));
  }

  refreshTokens(refreshToken: string): Observable<TokenPair> {
    return this.http
      .post<ApiResponse<TokenPair>>(`${this.baseUrl}/refresh`, { refreshToken })
      .pipe(map((res) => res.data));
  }

  getCurrentUser(token: string): Observable<User> {
    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });
    return this.http
      .get<ApiResponse<User>>(`${environment.apiUrl}/users/me`, { headers })
      .pipe(map((res) => res.data));
  }
}
