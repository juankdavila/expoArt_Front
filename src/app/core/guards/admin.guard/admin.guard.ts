import { Injectable, inject } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AdminGuard implements CanActivate {

  private router = inject(Router);

  canActivate(): boolean {

    const token = localStorage.getItem('token');

    // ❌ No hay sesión
    if (!token) {
      this.router.navigate(['/login']);
      return false;
    }

    // 🔓 Decodificar JWT
    const payload = JSON.parse(atob(token.split('.')[1]));
    const rolId = Number(payload.rolId);

    // ❌ No es admin
    if (rolId !== 1) {
      this.router.navigate(['/no-autorizado']);
      return false;
    }

    return true; // ✔ Es admin
  }
}
