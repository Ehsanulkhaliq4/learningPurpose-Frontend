import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import baseUrl from './helper';

export interface DashboardStats {
  role: 'ADMIN' | 'NORMAL';
  username: string;
  totals: Record<string, number>;
  mine: Record<string, number>;
  generatedAt: string;
}

@Injectable({ providedIn: 'root' })
export class DashboardService {
  constructor(private http: HttpClient) {}

  getStats(): Observable<DashboardStats> {
    return this.http.get<DashboardStats>(`${baseUrl}/api/dashboard/stats`);
  }
}
