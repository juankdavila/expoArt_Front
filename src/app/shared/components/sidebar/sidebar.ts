import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { Component, EventEmitter, HostBinding, HostListener, inject, OnInit, Output } from '@angular/core';
import { MatDividerModule } from '@angular/material/divider';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatListModule } from '@angular/material/list';
import { AuthService } from '../../services/auth.service';
import { Router, RouterLink, RouterModule } from '@angular/router';
import { FiltroService } from '../../services/filtro.service';


@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [MatExpansionModule, MatListModule, MatDividerModule, CommonModule, MatIconModule, RouterLink,RouterModule],
  templateUrl: './sidebar.html',
  styleUrls: ['./sidebar.css']
})
export class Sidebar {
  private router = inject(Router);
  private authService = inject(AuthService);
  public filtroService = inject(FiltroService)

  // Observable del usuario
  usuario$ = this.authService.usuario$;

  @Output() cerrar = new EventEmitter<void>();

  cerrarSesionDesdeSidebar() {
    this.authService.logout();
    this.router.navigate(['/layout']); 
    this.cerrar.emit(); 
  }

  obtenerRutaPerfil(usuario: any) {
    return `/layout/perfil/${usuario.usuarioId}`;
  }
  seleccionarCategoria(categoria: string | null) {
    console.log('Click en categoría:', categoria);
    this.filtroService.setFiltroCategoria(categoria);

  }
}

