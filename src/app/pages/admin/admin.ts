import { Component, inject, OnInit } from '@angular/core';
import { ObraService } from '../../shared/services/obra.service';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';
import { ObraDTO } from '../../modelos/obras';


@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule,FormsModule,
  MatIconModule,
  MatButtonModule,
  MatDividerModule],
  templateUrl: './admin.html',
  styleUrls: ['./admin.css'],
})
export class Admin implements OnInit{
  private obraService = inject(ObraService);

  obras: ObraDTO[] = [];
  estadoFiltro: string = '';
  obrasFiltradas: ObraDTO[] = [];


  ngOnInit(): void {
    this.cargarObras();


  }


  cargarObras(): void {
    this.obraService.obtenerObrasAdmin().subscribe({
      next: obras => {
        console.log('Obras admin:', obras);
        this.obras = obras;
        this.filtrarObras();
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


}
