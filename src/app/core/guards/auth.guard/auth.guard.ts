import { Injectable, inject } from '@angular/core';
import { CanActivate, Router, ActivatedRouteSnapshot } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  private router = inject(Router);

  canActivate(route: ActivatedRouteSnapshot): boolean {
    const token = localStorage.getItem('usuario')
      ? JSON.parse(localStorage.getItem('usuario')!).token
      : null;

    if (!token) {
      this.router.navigate(['/login']);
      return false;
    }

    try {
      // Decodificar el payload del JWT
      const payload = JSON.parse(atob(token.split('.')[1]));
      const rolId = Number(payload.rolId);
      const exp = payload.exp * 1000; // convertir a milisegundos

      // 🔎 Validar expiración
      if (Date.now() > exp) {
        localStorage.removeItem('usuario');
        this.router.navigate(['/login']);
        return false;
      }

      // Roles permitidos desde la ruta
      const rolesPermitidos: number[] | undefined = route.data?.['roles'];

      if (!rolesPermitidos || rolesPermitidos.length === 0) {
        return true; // si no hay restricción, dejar pasar
      }

      if (!rolesPermitidos.includes(rolId)) {
        this.router.navigate(['/no-autorizado']);
        return false;
      }

      return true;

    } catch {
      localStorage.removeItem('usuario');
      this.router.navigate(['/login']);
      return false;
    }
  }
}
