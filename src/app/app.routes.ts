import { Routes } from '@angular/router';
import { Home } from './pages/home/home.component';
import { Destinations } from './pages/destinations/destinations.component';
import { Packages } from './pages/packages/packages.component';
import { Contact } from './pages/contact/contact.component';
import { Login } from './pages/login/login.component';
import { authGuard, loginGuard } from './guards/auth.guards';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'login', component: Login, canActivate: [loginGuard] },
  { path: 'home', component: Home, canActivate: [authGuard] },
  { path: 'destinations', component: Destinations, canActivate: [authGuard] },
  { path: 'packages', component: Packages, canActivate: [authGuard] },
  { path: 'contact', component: Contact, canActivate: [authGuard] },
  { path: '**', redirectTo: 'home' }
];
