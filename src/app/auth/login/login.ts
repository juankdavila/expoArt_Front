import { Component, inject, OnInit } from '@angular/core';
import { AuthService } from '../../shared/services/auth.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class Login implements OnInit {
  email = '';
  contrasena = '';
  error = '';

  private authService = inject(AuthService);
  private router = inject(Router);

  usuario: any = null;

  ngOnInit(): void {
    this.authService.usuario$.subscribe(user => {
      this.usuario = user;
    });
  }

  handleLogin(): void {
    this.authService.login(this.email, this.contrasena)
      .subscribe({
        next: (res: any) => {
          // 🔐 Guardar token y usuario en localStorage
          const usuario = {
            id: res.usuarioId,
            nombre: res.nombre,
            email: res.email,
            rol: res.rol,
            token: res.token
          };
          localStorage.setItem('usuario', JSON.stringify(usuario));
          this.authService.usuarioSubject.next(usuario);

          // 🔀 Redirección según rol
          const rol = Number(res.rol);
          if (rol === 1) this.router.navigate(['/layout/admin']);
          else if (rol === 2) this.router.navigate(['/layout/estudiante']);
          else if (rol === 3) this.router.navigate(['/layout/visitante']);
        },
        error: (err) => {
          this.error = err?.error || 'Credenciales incorrectas';
        }
      });
  }
}
