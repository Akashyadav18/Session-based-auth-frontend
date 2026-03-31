import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { About } from './components/about/about';
import { Emp } from './components/emp/emp';
import { Login } from './auth/login/login';
import { Register } from './auth/register/register';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
    { path: "", redirectTo: "home", pathMatch: 'full' },
    { path: "home", component: Home },
    { path: "about", component: About },
    { path: "emp", component: Emp, canActivate: [authGuard] },
    { path: "login", component: Login },
    { path: "register", component: Register }
];
