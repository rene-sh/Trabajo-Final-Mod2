import { Routes } from '@angular/router';
import { authGuard, adminGuard } from './guards/auth.guard';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./pages/home/home'),
    },
    {
        path: 'nosotros',
        loadComponent: () => import('./pages/about/about'),
        canActivate: [authGuard]
    },
    {
        path: 'productos',
        loadChildren: () => import('./pages/products/products.route'),
        canActivate: [authGuard]
    },
    {
        path: 'contacto',
        loadComponent: () => import('./pages/contact/contact'),
        canActivate: [authGuard]
    },
    {
        path: 'usuarios',
        loadChildren: () => import('./pages/user/user.routes'),
        canActivate: [authGuard, adminGuard]
    },
    {
        path: 'login',
        loadComponent: () => import('./components/login/login'),//.then(m => m.LoginComponent)
    },
    {
        path: '**',
        redirectTo: ''
    }

];
