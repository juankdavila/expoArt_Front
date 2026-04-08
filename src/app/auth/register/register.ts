import { Component, inject } from '@angular/core';
import { AuthService } from '../../shared/services/auth.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  nombre = '';
  email = '';
  contrasena = '';
  tipoUsuario: 'estudiante' | 'visitante' | 'admin' = 'estudiante';
  claveAdmin = '';
  error = '';
  mensaje = '';

  mostrarClaveAdmin = false; // Decide si mostrar el campo de clave admin

  private authService = inject(AuthService);
  private router = inject(Router);

  handleRegister() {

  if (this.contrasena.length < 6) {
    Swal.fire({
      icon: 'warning',
      title: 'Contraseña inválida',
      text: 'La contraseña debe tener al menos 8 caracteres'
    });
    return;
  }

  this.authService.register(
    this.nombre,
    this.email,
    this.contrasena,
    this.mostrarClaveAdmin ? this.claveAdmin : ''
  ).subscribe({
    next: (res: any) => {
      Swal.fire({
        icon: 'success',
        title: 'Registro exitoso',
        text: res?.mensaje ?? 'Usuario registrado correctamente',
        confirmButtonColor: '#2ecc71'
      }).then(() => {
        this.router.navigate(['/login']);
      });
    },
    error: (err) => {
      const mensajeError =
      err?.error?.errors?.Contrasena?.[0] ||
          err?.error?.errors?.Email?.[0] ||
          err?.error?.message ||
          'Ocurrió un error inesperado';
      Swal.fire({
        icon: 'error',
        title: 'Error en el registro',
        text: mensajeError,
        confirmButtonColor: '#e74c3c'
      });
    }
  });
}

}



