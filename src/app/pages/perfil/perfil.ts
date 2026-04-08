import { Component, inject, OnInit, OnDestroy } from '@angular/core';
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
import { FiltroService } from '../../shared/services/filtro.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatButtonModule,
    MatMenuModule,
    MatDividerModule,
    MatIconModule,
    MatCardModule,
    Formulario
  ],
  templateUrl: './perfil.html',
  styleUrls: ['./perfil.css']
})
export class Perfil implements OnInit, OnDestroy {

  private authService = inject(AuthService);
  private obraService = inject(ObraService);
  public filtroService = inject(FiltroService);

  private subs: Subscription[] = [];

  // filtros globales
  filtroTitulo: string = '';
  filtroArtista: string = '';
  filtroCategoria: string | null = null;

  usuario: any = null;
  obras: ObraDTO[] = [];
  obraEditando: ObraDTO | undefined;
  categoriaSeleccionada: number | null = null;
  mostrarFormulario: boolean = false;
  compras: ObraDTO[] = [];

  categorias = [
    { id: 1, nombre: 'Diseño Gráfico' },
    { id: 2, nombre: 'Pintura' },
    { id: 3, nombre: 'Escultura' },
    { id: 4, nombre: 'Cerámica' }
  ];

  ngOnInit(): void {

    // 🔐 Usuario
    this.subs.push(
      this.authService.usuario$.subscribe(usuario => {
        this.usuario = usuario;
        console.log('Rol actual:', usuario?.rol);

        if (usuario?.id) {
          this.cargarObrasDelUsuario(usuario.id);

          if (usuario.rol === 3) {
            this.cargarObrasCompradas(usuario.id);
          }
        }
      })
    );

    // 🔍 Filtros
    this.subs.push(
      this.filtroService.filtroTitulo$.subscribe(valor => {
        this.filtroTitulo = valor;
      })
    );

    this.subs.push(
      this.filtroService.filtroArtista$.subscribe(valor => {
        this.filtroArtista = valor;
      })
    );

    this.subs.push(
      this.filtroService.filtroCategoria$.subscribe(valor => {
        this.filtroCategoria = valor;
        console.log('Categoría seleccionada en Perfil:', valor);
      })
    );
  }

  ngOnDestroy(): void {
    this.subs.forEach(s => s.unsubscribe());
  }

  // 🔐 Roles
  esEstudiante(): boolean { return this.usuario?.rol === 2; }
  esVisitante(): boolean { return this.usuario?.rol === 3; }
  esAdmin(): boolean { return this.usuario?.rol === 1; }

  cargarObrasDelUsuario(usuarioId: number): void {
    this.obraService.getObrasPorUsuario(usuarioId).subscribe({
      next: obras => this.obras = obras || [],
      error: err => {
        console.error('Error al cargar obras:', err);
        this.obras = [];
      }
    });
  }

  cargarObrasCompradas(usuarioId: number): void {
    this.obraService.getObrasCompradasPorUsuario(usuarioId).subscribe({
      next: compras => this.compras = compras || [],
      error: err => {
        console.error('Error al cargar compras:', err);
        this.compras = [];
      }
    });
  }

  get obrasFiltradas(): ObraDTO[] {
    return this.obras.filter(obra => {
      const t = this.filtroTitulo
        ? obra.titulo.toLowerCase().includes(this.filtroTitulo.toLowerCase())
        : true;

      const a = this.filtroArtista
        ? obra.nombreUsuario.toLowerCase().includes(this.filtroArtista.toLowerCase())
        : true;

      const c = this.filtroCategoria
        ? obra.nombreCategoria === this.filtroCategoria
        : true;

      return t && a && c;
    });
  }

  get comprasFiltradas(): ObraDTO[] {
    return this.compras.filter(obra => {
      const t = this.filtroTitulo
        ? obra.titulo.toLowerCase().includes(this.filtroTitulo.toLowerCase())
        : true;

      const a = this.filtroArtista
        ? obra.nombreUsuario.toLowerCase().includes(this.filtroArtista.toLowerCase())
        : true;

      const c = this.filtroCategoria
        ? obra.nombreCategoria === this.filtroCategoria
        : true;

      return t && a && c;
    });
  }

  abrirFormularioNuevaObra(): void {
    this.obraEditando = undefined;
    this.mostrarFormulario = true;
  }

  editarObra(obra: ObraDTO): void {
    this.obraEditando = obra;
    this.categoriaSeleccionada = obra.categoriaId;
    this.mostrarFormulario = true;
  }

  guardarObra(obra: ObrasCreacionDTO): void {
    const usuarioId = this.authService.usuarioActual?.id;
    if (!usuarioId) return;

    if (this.obraEditando) {
      this.obraService.actualizarObra(this.obraEditando.obraId, obra).subscribe({
        next: () => {
          this.cerrarFormulario();
          this.cargarObrasDelUsuario(usuarioId);
          Swal.fire('Actualizada', 'La obra fue actualizada', 'success');
        },
        error: () => Swal.fire('Error', 'No se pudo actualizar', 'error')
      });
    } else {
      this.obraService.crearObra(obra).subscribe({
        next: () => {
          this.cerrarFormulario();
          this.cargarObrasDelUsuario(usuarioId);
          Swal.fire('¡Obra subida!', 'Enviada para revisión', 'success');
        },
        error: () => Swal.fire('Error', 'No se pudo crear la obra', 'error')
      });
    }
  }
  getNombreCategoria(categoriaId: number): string {
  const categoria = this.categorias.find(c => c.id === categoriaId);
  return categoria ? categoria.nombre : 'Sin categoría';
}


  eliminarObra(obraId: number): void {
    if (!confirm('¿Deseas eliminar esta obra?')) return;

    this.obraService.eliminarObra(obraId).subscribe({
      next: () => {
        this.cargarObrasDelUsuario(this.usuario.id);
      },
      error: err => console.error(err)
    });
  }

  cerrarFormulario(): void {
    this.obraEditando = undefined;
    this.categoriaSeleccionada = null;
    this.mostrarFormulario = false;
  }
}
