import { CarritoService } from './../../services/carrito.service';
import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { FiltroService } from '../../services/filtro.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule, MatIconModule],
  templateUrl: './header.html',
  styleUrls: ['./header.css']
})
export class Header {
  private router = inject(Router);
  private authService = inject(AuthService);
  public carritoService = inject(CarritoService)
  public filtroService = inject(FiltroService)
  categoriasAbiertas = false;

toggleCategorias() {
  this.categoriasAbiertas = !this.categoriasAbiertas;
}


  usuario: any = null;
  cantidadCarrito = 0;


  // Recibido desde Layout
  @Input() sidebarAbierto: boolean = false;
  @Input() ocultarBoton: boolean = false;

  // Evento para abrir/cerrar sidebar
  @Output() toggleSidebarEvent = new EventEmitter<void>();

  textoBusqueda = new FormControl('');
  tipoBusqueda = new FormControl('titulo');

  ngOnInit() {
  this.authService.usuario$.subscribe(user => {
    this.usuario = user;

    if (this.usuario?.usuarioId) {
      this.carritoService.cargarCarritoUsuario(this.usuario.usuarioId);
    }
  });

  this.carritoService.listaCarrito$.subscribe(items => {
    this.cantidadCarrito = items.length;
  });
}





  abrirSidebar() {
    this.toggleSidebarEvent.emit();
  }

  handleLogout() {
    this.authService.logout();
  }
}
