// filtro.service.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class FiltroService {
  private filtroTituloSubject = new BehaviorSubject<string>('');
  private filtroArtistaSubject = new BehaviorSubject<string>('');
  private filtroCategoriaSubject = new BehaviorSubject<string | null>(null);

  filtroTitulo$ = this.filtroTituloSubject.asObservable();
  filtroArtista$ = this.filtroArtistaSubject.asObservable();
  filtroCategoria$ = this.filtroCategoriaSubject.asObservable();

  setFiltroTitulo(valor: string) {
    this.filtroTituloSubject.next(valor);
  }

  setFiltroArtista(valor: string) {
    this.filtroArtistaSubject.next(valor);
  }

  setFiltroCategoria(valor: string | null) {
    this.filtroCategoriaSubject.next(valor);
  }
}
