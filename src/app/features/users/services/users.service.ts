import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../../../../environments/environment';
import { User, ApiResponse, PaginatedResponse } from '../../../core/models';

@Injectable({ providedIn: 'root' })
export class UsersService {
  private readonly baseUrl = `${environment.apiUrl}/users`;

  constructor(private readonly http: HttpClient) {}

  getUsers(page = 1, limit = 10): Observable<PaginatedResponse<User>> {
    const params = new HttpParams().set('page', page).set('limit', limit);
    return this.http
      .get<ApiResponse<PaginatedResponse<User>>>(this.baseUrl, { params })
      .pipe(map((res) => res.data));
  }

  getUser(id: string): Observable<User> {
    return this.http
      .get<ApiResponse<User>>(`${this.baseUrl}/${id}`)
      .pipe(map((res) => res.data));
  }

  createUser(data: { name: string; email: string; password: string }): Observable<{ id: string }> {
    return this.http
      .post<ApiResponse<{ id: string }>>(this.baseUrl, data)
      .pipe(map((res) => res.data));
  }

  updateUser(id: string, data: { name: string; email: string }): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/${id}`, data);
  }

  deleteUser(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }

  changePassword(id: string, data: { currentPassword: string; newPassword: string }): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/${id}/password`, data);
  }
}
