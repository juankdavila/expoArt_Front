import { CategoriaService } from '../../shared/services/categoria.service';
import { Component, inject, OnInit } from '@angular/core';
import { ObraDTO } from '../../modelos/obras';
import { ObraService } from '../../shared/services/obra.service'; // <-- Corregido
import { MatSnackBar } from '@angular/material/snack-bar';
import { HttpResponse } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-categorias',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './categorias.html',
  styleUrls: ['./categorias.css'],
})
export class Categorias implements OnInit {

  obras: ObraDTO[] = [];
  private snackBar = inject(MatSnackBar);
  private obraService = inject(ObraService); // <-- Corregido

  ngOnInit(): void {
    this.cargarObras();
  }

  cargarObras(): void {
  const pagina = 1;
  const recordsPorPagina = 10;

  this.obraService.obtenerObrasPaginacion(pagina, recordsPorPagina)
    .subscribe({
      next: (obras) => {
        this.obras = obras; // ya recibes el array directamente
        console.log('Obras cargadas:', this.obras);
      },
      error: (error) => {
        console.error('Error al cargar obras:', error);
      }
    });
}

}
