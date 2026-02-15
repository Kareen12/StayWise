import { Routes } from '@angular/router';
import { MainLayout } from './features/layout/main-layout/main-layout';
import { Tenant } from './features/tenant/tenant';
import { Admin } from './features/admin/admin';
import { Owner } from './features/owner/owner';
import { Home } from './features/dashboard/home/home';

export const routes: Routes = [
    {
        path: '', 
        component: MainLayout, 
        children: [
            {path: '', component: Home},
            {path: 'tenant', component: Tenant},
            {path: 'admin', component: Admin},
            {path: 'owner', component: Owner}
        ]
    }
];
