import { InputImg } from './../../shared/utils/input-img/input-img';
import { CommonModule } from '@angular/common';
import { Component, inject, Input, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ObraDTO } from '../../modelos/obras';
import { ObraService } from '../../shared/services/obra.service';
import { ObraAdminDTO } from '../../modelos/obra.admin';



@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class Home implements OnInit {
  private obraService = inject(ObraService);
  private route = inject(ActivatedRoute);

  ExposicionesDestacadas: ObraDTO[] = [];

  categorias = ['diseno', 'pintura', 'escultura', 'ceramica'];


  @Input() modelo?: ObraDTO;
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
    this.obraService.obtenerObrasDestacadas().subscribe({
      next: obras => {
        this.ExposicionesDestacadas = obras;
      },
      error: err => console.error('Error cargando destacadas', err)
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
