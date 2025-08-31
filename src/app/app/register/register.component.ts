import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
 
@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
    templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss'],


})
export class RegisterComponent {
  name=''; email=''; password='';
  msg=''; error='';
 
  constructor(private auth: AuthService, private router: Router) {}
 
  register() {
    this.msg = this.error = '';
this.auth.register({ name: this.name, email: this.email, password: this.password }).subscribe({
      next: () => {
        this.msg = 'Registration successful. Redirecting to login...';
        setTimeout(() => this.router.navigate(['/']), 900);
      },
      error: (err) => this.error = err?.error?.error || 'Registration failed'
    });
  }
}