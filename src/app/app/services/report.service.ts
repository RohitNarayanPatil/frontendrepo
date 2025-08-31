// src/app/services/report.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment'; // same relative path
 
@Injectable({ providedIn: 'root' })
export class ReportService {
  private base = environment.apiurl;
  constructor(private http: HttpClient) {}
  getReports() {
    return this.http.get(`${this.base}/api/report`);
  }
}