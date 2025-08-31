// src/app/app.routes.ts
import { Routes } from '@angular/router';
 
import { LoginComponent } from '../../src/app/app/login/login.component';
import { RegisterComponent } from '../../src/app/app/register/register.component';
import { DashboardComponent } from '../../src/app/app/dashboard/dashboard.component';
import { UsersComponent } from '../../src/app/app/users/users.component';
import { ReportsComponent } from '../../src/app/app/reports/reports.component';
 
import { authGuard } from '../../src/app/app/guards/auth.guard';
 
export const routes: Routes = [
  { path: '', component: LoginComponent }, // default = login
  { path: 'register', component: RegisterComponent },
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [authGuard],
    children: [
      { path: 'users', component: UsersComponent },
      { path: 'reports', component: ReportsComponent },
      { path: '', redirectTo: 'users', pathMatch: 'full' }
    ]
  },
  { path: '**', redirectTo: '' }
];