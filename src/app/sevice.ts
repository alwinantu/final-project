import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { API_CONFIG } from './config/api.config';
import { catchError, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Sevice {
  constructor(private http: HttpClient) {}

  getproduct() {
    const url = `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.CARS}`;
    console.log('Fetching products from:', url);
    return this.http.get(url).pipe(
      catchError(this.handleError)
    );
  }

  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'An error occurred';

    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Error: ${error.error.message}`;
      console.error('Client-side error:', error.error);
    } else {
      // Server-side error
      errorMessage = `Server Error: ${error.status} - ${error.statusText}`;
      console.error('Server-side error:', error);
    }

    console.error('Full error:', error);
    return throwError(() => new Error(errorMessage));
  }
}
