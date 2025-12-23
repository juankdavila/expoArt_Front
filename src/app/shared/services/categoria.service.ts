import { HttpClient, HttpParams, HttpResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ObraDTO } from '../../modelos/obras';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CategoriaService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5201/api/obras';

  // Obtener obras paginadas
  /*obtenerObrasPaginacion(paginacion: { pagina: number; recordsPorPagina: number }): Observable<HttpResponse<ObraDTO[]>> {
    const params = new HttpParams()
      .set('pagina', paginacion.pagina)
      .set('recordsPorPagina', paginacion.recordsPorPagina);

    return this.http.get<ObraDTO[]>(this.apiUrl, { observe: 'response', params });
  }*/

}
