// src/app/services/auth.service.ts
import { Injectable } from '@angular/core';
import { HttpClient ,HttpClientModule} from '@angular/common/http';
import { environment } from '../../../environments/environment';  // <-- correct relative path



@Injectable({ providedIn: 'root' })
export class AuthService {
  private base = environment.apiurl;
 
  constructor(public http: HttpClient) {}
 
  register(payload: {name:string, email:string, password:string}) {
    return this.http.post(`${this.base}/api/auth/register`, payload);
  }
 
  login(payload: {email:string, password:string}) {
    return this.http.post(`${this.base}/api/auth/login`, payload);
  }
 
  getUsers() {
    return this.http.get(`${this.base}/api/auth/users`);
  }
 
  setToken(token: string) { localStorage.setItem('token', token); }
  getToken(): string | null { return localStorage.getItem('token'); }
  isLoggedIn(): boolean { return !!this.getToken(); }
  logout() { localStorage.removeItem('token'); }
}
 