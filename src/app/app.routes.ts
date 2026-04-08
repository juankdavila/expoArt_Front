import { Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { Layout } from './shared/components/layout/layout';
import { Login } from './auth/login/login';
import { Register } from './auth/register/register';
import { AuthGuard } from './core/guards/auth.guard/auth.guard';
import { Perfil } from './pages/perfil/perfil';
import { Admin } from './pages/admin/admin';
import { Galeria } from './pages/galeria/galeria';
import { Carrito } from './pages/carrito/carrito';
import { Usuario } from './pages/admin/usuario/usuario';



export const routes: Routes = [
  {
    path: 'layout',
    component: Layout,
    children: [
      { path: '', component: Home },

      // ADMIN
      { path: 'admin', component: Admin, canActivate: [AuthGuard], data: { roles: [1] }},
      { path: 'usuarios', component: Usuario, canActivate: [AuthGuard], data: { roles: [1] }},
      


      // ESTUDIANTE
      { path: 'estudiante', component: Home, canActivate: [AuthGuard], data: { roles: [2,3] }},

      // VISITANTE
      { path: 'visitante', component: Home, canActivate: [AuthGuard], data: { roles: [3] }},
      { path: 'perfil', component: Perfil, canActivate: [AuthGuard],data: { roles: [2,3] } },
      { path: 'galeria', component: Galeria, canActivate:[AuthGuard],data: {roles: [1,2,3]}},
      { path: 'carrito', component: Carrito, canActivate: [AuthGuard], data: { roles: [2,3] }},
    ]
  },

  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: '', redirectTo: 'layout', pathMatch: 'full' },
  { path: '**', redirectTo: 'layout' }
];




