import { Component, inject, OnInit } from '@angular/core';
import { AuthService } from '../../shared/services/auth.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Formulario } from '../../shared/utils/formulario/formulario';
import { ObraDTO, ObrasCreacionDTO } from '../../modelos/obras';
import { ObraService } from '../../shared/services/obra.service';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [CommonModule, FormsModule, MatButtonModule, MatMenuModule,
    MatDividerModule, MatIconModule,MatCardModule,Formulario],
  templateUrl: './perfil.html',
  styleUrls: ['./perfil.css']
})
export class Perfil implements OnInit {

  private authService = inject(AuthService);
  private obraService = inject(ObraService);

  usuario: any = null;
  obras: ObraDTO[] = [];
  obraEditando: ObraDTO | undefined;
  categoriaSeleccionada: number | null = null;
  mostrarFormulario: boolean = false;

  categorias = [
    { id: 1, nombre: 'Diseño Gráfico' },
    { id: 2, nombre: 'Pintura' },
    { id: 3, nombre: 'Escultura' },
    { id: 4, nombre: 'Cerámica' }
  ];

  ngOnInit(): void {
    this.authService.usuario$.subscribe(usuario => {
      this.usuario = usuario;
      if (usuario?.usuarioId) {
        this.cargarObrasDelUsuario(usuario.usuarioId);
      }
    });
  }

  esEstudiante(): boolean { return this.usuario?.rol === 2; }
  esVisitante(): boolean { return this.usuario?.rol === 3; }
  esAdmin(): boolean { return this.usuario?.rol === 1; }

  cargarObrasDelUsuario(usuarioId: number): void {
  this.obraService.obtenerObrasPaginacion(1, 100).subscribe({
    next: (obras) => {
      this.obras = obras.filter(o => o.usuarioId === usuarioId) || [];
      console.log('Obras cargadas:', this.obras);
    },
    error: (err) => console.error('Error al cargar obras:', err)
  });
}

  abrirFormularioNuevaObra(): void {
    this.showFormReset();
  }

  editarObra(obra: ObraDTO): void {
    this.obraEditando = obra;
    this.categoriaSeleccionada = obra.categoriaId;
    this.mostrarFormulario = true;
  }

  guardarObra(obra: ObrasCreacionDTO): void {

  if (!this.categoriaSeleccionada) {
    Swal.fire('Error', 'Selecciona una categoría', 'warning');
    return;
  }

  let imagenBase64 = obra.imagen;
  if (imagenBase64?.startsWith('data:image')) {
    imagenBase64 = imagenBase64.split(',')[1];
  }

  const obraParaGuardar = {
    titulo: obra.titulo,
    descripcion: obra.descripcion,
    imagen: imagenBase64 || '',
    precio: obra.precio,
    categoriaId: this.categoriaSeleccionada // ✅ CLAVE
  };

  this.obraService.crearObra(obraParaGuardar).subscribe({
    next: () => {
      this.cerrarFormulario();
      this.cargarObrasDelUsuario(this.usuario.usuarioId);

      Swal.fire({
        icon: 'success',
        title: '¡Obra subida!',
        text: 'La obra se ha enviado para revisión.',
        timer: 2000,
        showConfirmButton: false
      });
    },
    error: err => {
      console.error('Error al crear obra:', err);
      Swal.fire('Error', 'No se pudo subir la obra', 'error');
    }
  });
}





  getNombreCategoria(categoriaId: number): string {
  const cat = this.categorias.find(c => c.id === categoriaId);
  return cat ? cat.nombre : 'Sin categoría';
}

eliminarObra(obraId: number): void {
  if (!confirm('¿Deseas eliminar esta obra?')) return;

  this.obraService.eliminarObra(obraId).subscribe({
    next: () => {
      this.cargarObrasDelUsuario(this.usuario.id); // usar ID, no email
    },
    error: (err) => console.error('Error al eliminar obra:', err)
  });
}


  cerrarFormulario(): void {
    this.obraEditando = undefined;
    this.categoriaSeleccionada = null;
    this.mostrarFormulario = false;
  }

  private showFormReset() {
    this.obraEditando = undefined;
    this.mostrarFormulario = true;
  }

}
