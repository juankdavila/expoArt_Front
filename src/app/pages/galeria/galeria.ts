import { Component, inject, OnInit } from '@angular/core';
import { ObraService } from '../../shared/services/obra.service';
import { ObraDTO } from '../../modelos/obras';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-galeria',
  imports: [CommonModule],
  templateUrl: './galeria.html',
  styleUrl: './galeria.css',
})
export class Galeria implements OnInit{
  private obraService = inject(ObraService);

  obras: ObraDTO[] = [];  // aquí se guardan todas las obras

  constructor() {}

  ngOnInit(): void {
    this.cargarObras();
  }

  cargarObras(): void {
    // Trae todas las obras aprobadas, sin importar si son destacadas o no
    this.obraService.obtenerObrasAprobadas().subscribe({
      next: (obras) => {
        this.obras = obras;
      },
      error: (err) => {
        console.error('Error al cargar obras:', err);
      }
    });
  }

}
