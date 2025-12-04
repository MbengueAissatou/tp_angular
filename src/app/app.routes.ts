import { Routes } from '@angular/router';
import { Login } from './login/login';

import { Home } from './home/home';
import { RegisterComponent } from './register/register';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'register', component: RegisterComponent },
  { path: 'home', component: Home },
  { path: '**', redirectTo: 'login' }
];
