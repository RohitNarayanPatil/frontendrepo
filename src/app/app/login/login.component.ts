import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
 import { HttpClientModule } from '@angular/common/http';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule,HttpClientModule],
    templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],


})
export class LoginComponent {
  email = '';
  password = '';
  error = '';
 
  constructor(private auth: AuthService, private router: Router) {}
 
  login() {
    this.error = '';
this.auth.login({ email: this.email, password: this.password }).subscribe({
      next: (res: any) => {
        if (res?.token) {
          this.auth.setToken(res.token);
          this.router.navigate(['/dashboard']);
        } else {
          this.error = 'Invalid response from server';
        }
      },
      error: (err) => this.error = err?.error?.error || 'Login failed'
    });
  }
  goRegister(){ this.router.navigate(['/register']); }
}