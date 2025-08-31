import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../services/auth.service';
 
@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule],
   templateUrl: './users.component.html',
  styleUrls: ['./users.component.scss']

})
export class UsersComponent implements OnInit {

  users:any[]=[]; loading=false;
  constructor(private auth: AuthService) {}
  ngOnInit(): void {
    this.loading = true;
    this.auth.getUsers().subscribe({
     
      next: (res:any)=>{ this.users = res || []; this.loading=false; },
      error: ()=>{ this.loading=false; }
    });
     console.warn("0",this.auth.getUsers())
  }
}