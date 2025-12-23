import { CommonModule } from '@angular/common';
import { Component, HostListener, inject } from '@angular/core';
import { RouterLink, RouterModule, RouterOutlet } from '@angular/router';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatListModule } from '@angular/material/list';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { Footer } from '../footer/footer';
import { Header } from '../header/header';
import { Sidebar } from '../sidebar/sidebar';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterModule, MatExpansionModule, MatListModule, MatDividerModule,
    MatIconModule, CommonModule,Header, Footer, RouterOutlet,Sidebar],
  templateUrl: './layout.html',
  styleUrls: ['./layout.css']
})
export class Layout {
  sidebarAbierto = false;
  ocultarBoton = false;
  private ultimaPosicionScroll = 0;

  toggleSidebar() {
    this.sidebarAbierto = !this.sidebarAbierto;
  }

  cerrarSidebar() {
    this.sidebarAbierto = false;
  }
  @HostListener('window:scroll', [])
  onScroll() {
    const posicionActual = window.scrollY;

    if (posicionActual > this.ultimaPosicionScroll && posicionActual > 50) {
      // 🔽 Bajando → ocultar botón
      this.ocultarBoton = true;
    } else {
      // 🔼 Subiendo → mostrar botón
      this.ocultarBoton = false;
    }

    this.ultimaPosicionScroll = posicionActual;
  }



}
