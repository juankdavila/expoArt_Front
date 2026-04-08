import { CommonModule } from '@angular/common';
import { Component, inject, Input, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ObraDTO } from '../../modelos/obras';
import { ObraService } from '../../shared/services/obra.service';
import { MatButtonModule } from '@angular/material/button';
import { MatSpinner } from '@angular/material/progress-spinner';



@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, MatButtonModule,MatSpinner],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class Home implements OnInit {
  private obraService = inject(ObraService);
  private route = inject(ActivatedRoute);

  ExposicionesDestacadas: ObraDTO[] = [];

  loading: boolean = false;


  categorias = ['diseno', 'pintura', 'escultura', 'ceramica'];



  imagenes: { [categoria: string]: string } = {};

  ngOnInit(): void {
    this.cargarDestacadas();

    this.categorias.forEach(cat => {
      this.imagenes[cat] = localStorage.getItem(`imagen_${cat}`) || '';
    });
  }
  ngAfterViewInit() {
    // Scroll automático al fragment (ej: contacto)
    this.route.fragment.subscribe(fragment => {
      if (fragment) {
        const element = document.getElementById(fragment);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }


  procesarvoto(voto: number) {
    alert(`Calificación otorgada: ${voto}`);
}

cargarDestacadas(): void {
  this.loading = true; // comienza el loading
  this.obraService.obtenerObrasDestacadas().subscribe({
    next: obras => {
      this.ExposicionesDestacadas = obras;
      this.loading = false; // termina el loading
    },
    error: err => {
      console.error('Error cargando destacadas', err);
      this.loading = false; // termina el loading incluso si hay error
    }
  });
}




archivoSeleccionado(file: File, categoria: string) {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      this.imagenes[categoria] = reader.result as string;
      // Guardar en localStorage para persistencia
      localStorage.setItem(`imagen_${categoria}`, this.imagenes[categoria]);
    }
  }

  
}
