import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterOutlet, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
 
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink],
    templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
,

})
export class DashboardComponent {
  constructor(private auth: AuthService, private router: Router){}
  logout(){ this.auth.logout(); this.router.navigate(['/']); }
}