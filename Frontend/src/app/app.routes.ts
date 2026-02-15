import { Routes } from '@angular/router';
import { MainLayout } from './features/layout/main-layout/main-layout';
import { Tenant } from './features/tenant/tenant';
import { Admin } from './features/admin/admin';
import { Owner } from './features/owner/owner';
import { Home } from './features/dashboard/home/home';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
    //private routes
    {
        path: '', 
        component: MainLayout, 
        canActivate: [authGuard],
        children: [
            {path: '', component: Home},
            {path: 'tenant', component: Tenant},
            {path: 'admin', component: Admin},
            {path: 'owner', component: Owner}
        ]
    },

    //public routes 
    // Why Above LIKE this?
    // Because we don’t want them inside: MainLayoutComponent
    // Login page should be clean.
    {
        path: 'login',
        loadComponent: () => 
           import("./features/auth/login/login") 
           .then(m => m.Login)
        
    },
    {
        path: 'register',
        loadComponent: () => 
            import("./features/auth/register/register")
            .then(m => m.Register)
    }
];
