import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams, HttpResponse } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { map, tap } from 'rxjs/operators';
import { AuthService } from './auth.service';
import { ObraDTO, ObrasCreacionDTO } from '../../modelos/obras';



@Injectable({ providedIn: 'root' })
export class ObraService {
  private http = inject(HttpClient);
  private authService = inject(AuthService);

  private apiUrl = 'http://localhost:5201/api/Obras1';

  private obrasSubject = new BehaviorSubject<ObraDTO[]>([]);
  obras$ = this.obrasSubject.asObservable();

  // Cargar las obras del estudiante logueado
  cargarObrasDelUsuario(): void {
    const usuario = this.authService.usuarioActual;
    if (!usuario) return;

    this.http.get<ObraDTO[]>(`${this.apiUrl}/usuario/${usuario.usuarioId}`)
      .subscribe(obras => this.obrasSubject.next(obras));
  }

  getObrasPorUsuario(id: number): Observable<ObraDTO[]> {
    return this.http.get<ObraDTO[]>(`${this.apiUrl}/usuario/${id}`);
  }

    // =========================
  // 👨‍🎓 ADMIN
  // =========================

  obtenerObrasAdmin(): Observable<ObraDTO[]> {
    return this.http.get<ObraDTO[]>(`${this.apiUrl}/admin`);
  }


  // =========================
  // 📄 PAGINACIÓN GENERAL
  // =========================
  obtenerGaleriaPaginada(pagina: number, recordsPorPagina: number): Observable<any> { const params = new HttpParams() .set('pagina', pagina) .set('recordsPorPagina', recordsPorPagina); return this.http.get<any>(`${this.apiUrl}/galeria`, { params }); }

  obtenerObrasPaginacion(pagina: number, recordsPorPagina: number): Observable<ObraDTO[]> {
  const params = new HttpParams()
    .set('pagina', pagina)
    .set('recordsPorPagina', recordsPorPagina);

  return this.http.get<ObraDTO[]>(this.apiUrl, { params });
}

// ✅ Método para subir imagen


// =========================
  // 📄 PAGINACIÓN GENERAL
  // =========================
  cambiarEstadoObra(obraId: number, nuevoEstado: number) {
  return this.http.patch(`${this.apiUrl}/${obraId}/estado`, { nuevoEstado });
}

cambiarDestacada(obraId: number, destacada: boolean) {
  return this.http.patch(`${this.apiUrl}/${obraId}/destacada`, { destacada });
}

// =========================
// 🏠 HOME - OBRAS APROBADAS
// =========================
obtenerObrasAprobadas(): Observable<ObraDTO[]> {
  return this.http.get<ObraDTO[]>(`${this.apiUrl}/galeria`);
}

obtenerObrasDestacadas(): Observable<ObraDTO[]> {
    return this.http.get<ObraDTO[]>(`${this.apiUrl}/destacadas`);
  }

 obtenerGaleria(): Observable<ObraDTO[]> {
    return this.http.get<ObraDTO[]>(`${this.apiUrl}/galeria`);
  }

  // =========================
// ➕ CREAR OBRA
// =========================
crearObra(obra: ObrasCreacionDTO): Observable<ObraDTO> {
  return this.http.post<ObraDTO>(this.apiUrl, obra);
}
  subirImagen(imagen: File): Observable<string> {
  const formData = new FormData();
  formData.append('archivo', imagen);
  return this.http.post<{ url: string }>('http://localhost:5201/api/Upload',
    formData) .pipe(map(resp => resp.url));
  }


 // Actualizar obra
  actualizarObra(obraId: number, obra: ObrasCreacionDTO) {
    return this.http.put<ObraDTO>(`${this.apiUrl}/${obraId}`, obra)
      .pipe(
        tap(obraActualizada => {
          const obrasActuales = this.obrasSubject.getValue();
          const index = obrasActuales.findIndex(o => o.obraId === obraId);
          if (index !== -1) {
            obrasActuales[index] = obraActualizada;
            this.obrasSubject.next([...obrasActuales]);
          }
        })
      );
  }

  //OBRAS COMPRADAS POR VISITANTE //
  getObrasCompradasPorUsuario(usuarioId: number): Observable<ObraDTO[]> {
    return this.http.get<ObraDTO[]>(`http://localhost:5201/api/compras/usuario/${usuarioId}/obras`); }


  // Eliminar obra
  eliminarObra(obraId: number): Observable<void> {
  return this.http.delete<void>(`${this.apiUrl}/${obraId}`).pipe(
    tap(() => {
      const actuales = this.obrasSubject.value;
      this.obrasSubject.next(actuales.filter(o => o.obraId !== obraId));
    })
  );
}
}
