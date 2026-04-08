import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UsuarioDTO } from '../../../modelos/usuario';
import { UsuariosService } from '../../../shared/services/usuario.service';

@Component({
  selector: 'app-usuario',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './usuario.html',
  styleUrl: './usuario.css',
})
export class Usuario {

  private usuarioService = inject(UsuariosService);

  usuarios: UsuarioDTO[] = [];
  nuevoAdmin = { nombre: '', email: '', contrasena: '' };
  mensajeAdmin: string = '';
  errorAdmin: string = '';
  mostrarFormulario: boolean = false;


  ngOnInit(): void {
    this.cargarUsuarios();
  }

  cargarUsuarios() {
    this.usuarioService.obtenerUsuarios().subscribe({
      next: res => this.usuarios = res,
      error: err => console.error(err)
    });
  }

  crearAdmin() {
  if (!this.nuevoAdmin.nombre || !this.nuevoAdmin.email || !this.nuevoAdmin.contrasena) {
    this.errorAdmin = 'Todos los campos son obligatorios';
    this.mostrarFormulario = false;
    return;

  }

  this.usuarioService.crearAdmin(this.nuevoAdmin).subscribe({
    next: (res) => {
      this.mensajeAdmin = res.mensaje || 'Administrador creado correctamente';
      this.errorAdmin = '';
      this.nuevoAdmin = { nombre: '', email: '', contrasena: '' };
      this.cargarUsuarios(); // 🔹 refresca la lista de usuarios
    },
    error: (err) => {
      console.error(err);
      this.errorAdmin = err.error || 'Error al crear administrador';
      this.mensajeAdmin = '';
    }
  });
}


 eliminar(id?: number) {
  if (!id || !confirm('¿Eliminar usuario?')) return;

  this.usuarioService.eliminarUsuario(id).subscribe({
    next: () => {
      alert('Usuario eliminado');
      this.cargarUsuarios();
    },
    error: err => {
      console.error(err);
      if (err.status === 403) alert('No tienes permisos para eliminar');
      else if (err.status === 404) alert('Usuario no encontrado');
      else alert('Error al eliminar usuario');
    }
  });
}

  cambiarEstado(usuario: UsuarioDTO) {
  const nuevoEstado = !usuario.estado;

  if (!confirm(`¿Deseas ${nuevoEstado ? 'activar' : 'suspender'} a ${usuario.nombre}?`)) return;

  this.usuarioService.cambiarEstado(usuario.usuarioId, nuevoEstado)
    .subscribe({
      next: () => usuario.estado = nuevoEstado,
      error: err => console.error(err)
    });
}


}
