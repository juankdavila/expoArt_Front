import { AuthService } from './../../shared/services/auth.service';
import { MatSpinner } from '@angular/material/progress-spinner';
import { Component, inject, OnInit } from '@angular/core';
import { ObraService } from '../../shared/services/obra.service';
import { CommonModule } from '@angular/common';
import { CarritoService } from '../../shared/services/carrito.service';
import { ObraDTO } from '../../modelos/obras';
import Swal from 'sweetalert2';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { CarritoDetalleDTO } from '../../modelos/carrito.detalle';
import { FiltroService } from '../../shared/services/filtro.service';

@Component({
  selector: 'app-galeria',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatButtonModule,
    MatTableModule,
    MatPaginatorModule,
    MatFormFieldModule,
    MatInputModule,
    MatSpinner
  ],
  templateUrl: './galeria.html',
  styleUrl: './galeria.css',
})
export class Galeria implements OnInit {

  private obraService = inject(ObraService);
  private carritoService = inject(CarritoService);
  private authService = inject(AuthService);
  public filtroService = inject(FiltroService);

  filtroTitulo: string = '';
  filtroArtista: string = '';
  filtroCategoria: string | null = null;

  obras: ObraDTO[] = [];
  compras: ObraDTO[] = [];
  usuario: any = null;

  carritoId!: number;
  itemsCarrito: CarritoDetalleDTO[] = [];

  page = 1;
  size = 12;
  loading = false;
  cantidadTotalRegistros!: number;

  ngOnInit(): void {

    // 🔹 filtros (UNA SOLA VEZ)
    this.filtroService.filtroTitulo$.subscribe(v => this.filtroTitulo = v);
    this.filtroService.filtroArtista$.subscribe(v => this.filtroArtista = v);
    this.filtroService.filtroCategoria$.subscribe(v => this.filtroCategoria = v);

    // 🔹 usuario
    this.authService.usuario$.subscribe(user => {
      this.usuario = user;
      if (user?.id) {
        this.cargarCarrito();
      }
    });

    // 🔹 obras
    this.cargarObras();
  }

  cargarCarrito() {
    if (!this.usuario?.id) return;
    this.carritoService.obtenerCarrito(this.usuario.id).subscribe({
      next: c => {
        this.carritoId = c.carritoId;
        this.cargarItemsCarrito();
      },
      error: err => console.error(err)
    });
  }

  cargarItemsCarrito() {
    if (!this.carritoId) return;
    this.carritoService.obtenerItems(this.carritoId).subscribe({
      next: items => this.itemsCarrito = items,
      error: err => console.error(err)
    });
  }

  cargarObras(): void {
    this.loading = true;
    this.obraService.obtenerGaleriaPaginada(this.page, this.size).subscribe({
      next: res => {
        this.obras = res.data;
        this.cantidadTotalRegistros = res.total;
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  agregarAlCarrito(obra: ObraDTO, event: Event) {
    event.stopPropagation();

    if (!this.usuario?.id) {
      Swal.fire('⚠️ Atención', 'Debes iniciar sesión', 'warning');
      return;
    }

    this.carritoService.obtenerCarrito(this.usuario.id).subscribe({
      next: carrito => {
        this.carritoService.agregarObra(carrito.carritoId, obra.obraId).subscribe({
          next: () => Swal.fire('✔️ Agregado', 'Obra añadida', 'success'),
          error: () => Swal.fire('⚠️ Error', 'No se pudo agregar', 'error')
        });
      }
    });
  }

  get obrasFiltradas(): ObraDTO[] {
    return this.obras.filter(o =>
      (!this.filtroTitulo || o.titulo.toLowerCase().includes(this.filtroTitulo.toLowerCase())) &&
      (!this.filtroArtista || o.nombreUsuario.toLowerCase().includes(this.filtroArtista.toLowerCase())) &&
      (!this.filtroCategoria || o.nombreCategoria?.toLowerCase() === this.filtroCategoria.toLowerCase())
    );
  }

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

  get totalPaginas(): number {
    return Math.ceil(this.cantidadTotalRegistros / this.size);
  }

  trackByObra(index: number, obra: ObraDTO) {
    return obra.obraId;
  }
}
