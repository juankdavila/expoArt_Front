import { MatSpinner } from '@angular/material/progress-spinner';
import { Component, inject, OnInit } from '@angular/core';
import { ObraService } from '../../shared/services/obra.service';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';
import { ObraDTO } from '../../modelos/obras';
import { UsuarioDTO } from '../../modelos/usuario';
import { AuthService } from '../../shared/services/auth.service';
import { UsuariosService } from '../../shared/services/usuario.service';


@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule,FormsModule,
  MatIconModule,
  MatButtonModule,
  MatDividerModule, MatSpinner],
  templateUrl: './admin.html',
  styleUrls: ['./admin.css'],
})
export class Admin implements OnInit{
  private obraService = inject(ObraService);
  private authService = inject(AuthService);
  private usuarioService = inject(UsuariosService);

  obras: ObraDTO[] = [];
  estadoFiltro: string = '';
  obrasFiltradas: ObraDTO[] = [];
  usuarios: UsuarioDTO[] = [];
  loading: boolean = false;
  page = 1; size = 12;
  cantidadTotalRegistros!:number;


  ngOnInit(): void {
    this.cargarObras();


  }



  cargarObras(): void {
    this.loading = true;
    this.obraService.obtenerObrasAdmin().subscribe({
      next: obras => {
        console.log('Obras admin:', obras);
        this.obras = obras;
        this.filtrarObras();
        this.loading = false; // termina el loading
      },
      error: err => console.error('Error admin:', err)

    });
  }

  filtrarObras():void {
  if (this.estadoFiltro === '') {
    this.obrasFiltradas = this.obras;
  } else {
    this.obrasFiltradas = this.obras.filter(
      o => o.estado_Obra === Number(this.estadoFiltro)
    );
  }
}

  aprobarObra(obraId: number): void {
    this.obraService.cambiarEstadoObra(obraId, 1).subscribe({
      next: () => {
        const obra = this.obras.find(o => o.obraId === obraId);
        if (obra) obra.estado_Obra = 1;
        this.filtrarObras();
        // Alerta SweetAlert
      Swal.fire({
        icon: 'success',
        title: 'Obra aprobada',
        text: 'La obra ha sido aprobada correctamente.',
        timer: 2000,
        showConfirmButton: false
      });
    },
    error: (err) => {
      console.error(err);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'No se pudo aprobar la obra.'
      });
    }
  });
}



  rechazarObra(obraId: number): void {
    this.obraService.cambiarEstadoObra(obraId, 2).subscribe({
      next: () => {
        const obra = this.obras.find(o => o.obraId === obraId);
        if (obra) obra.estado_Obra = 2;
        this.filtrarObras();
        // Alerta SweetAlert
      Swal.fire({
        icon: 'warning',
        title: 'Obra rechazada',
        text: 'La obra ha sido rechazada correctamente.',
        timer: 2000,
        showConfirmButton: false
      });
    },
    error: (err) => {
      console.error(err);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'No se pudo rechazar la obra.'
      });
    }
  });
  }

  cambiarDestacada(obra: ObraDTO): void {
  const nuevoValor = !obra.destacada;

  this.obraService.cambiarDestacada(obra.obraId, nuevoValor).subscribe({
    next: () => {
      obra.destacada = nuevoValor; // actualiza en pantalla

      // Alerta SweetAlert
      Swal.fire({
        icon: nuevoValor ? 'success' : 'info',
        title: nuevoValor ? 'Obra destacada' : 'Obra desmarcada',
        text: nuevoValor
          ? 'La obra ha sido marcada como destacada.'
          : 'La obra ha sido desmarcada como destacada.',
        timer: 2000,
        showConfirmButton: false
      });
    },
    error: (err) => {
      console.error(err);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'No se pudo cambiar el estado de destacada de la obra.'
      });
    }
  });
}
cargarUsuarios() {
  this.loading = true;
  this.usuarioService.obtenerUsuarios().subscribe({
    next: u => {
      this.usuarios = u;
      this.loading = false;
    },
    error: () => this.loading = false
  });
}

eliminarUsuario(usuarioId: number) {
  Swal.fire({
    title: '¿Eliminar usuario?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Sí, eliminar'
  }).then(result => {
    if(result.isConfirmed){
      this.usuarioService.eliminarUsuario(usuarioId).subscribe({
        next: () => {
          this.usuarios = this.usuarios.filter(u => u.usuarioId !== usuarioId);
          Swal.fire('Eliminado', 'Usuario eliminado correctamente', 'success');
        },
        error: () => Swal.fire('Error', 'No se pudo eliminar el usuario', 'error')
      });
    }
  });
}

eliminarObra(obraId: number) {
  Swal.fire({
    title: '¿Eliminar obra?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Sí, eliminar'
  }).then(result => {
    if(result.isConfirmed){
      this.obraService.eliminarObra(obraId).subscribe({
        next: () => {
          this.obras = this.obras.filter(o => o.obraId !== obraId);
          this.filtrarObras(); // 🔹 refresca la lista visible
          Swal.fire('Eliminado', 'Obra eliminada correctamente', 'success');
        },
        error: (err) => {
          console.error('Error al eliminar obra:', err);
          Swal.fire('Error', 'No se pudo eliminar la obra', 'error');
        }
      });
    }
  });
}

// 🔹 Métodos de paginación con slice
siguiente() {
  if (this.page < this.totalPaginas) {
    this.page++;
    this.cargarObras();
  }
}

anterior() {
  if (this.page > 1) {
    this.page--;
    this.cargarObras();
  }
}

  trackByObra(index: number, obra: ObraDTO) {
    return obra.obraId;
  }
  get totalPaginas(): number {
  return Math.ceil(this.cantidadTotalRegistros / this.size);
}


}
