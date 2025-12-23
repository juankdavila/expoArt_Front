import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams, HttpResponse } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { AuthService } from './auth.service';
import { ObraDTO, ObrasCreacionDTO } from '../../modelos/obras';
import { ObraAdminDTO } from '../../modelos/obra.admin';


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

  obtenerObrasPaginacion(pagina: number, recordsPorPagina: number): Observable<ObraDTO[]> {
  const params = new HttpParams()
    .set('pagina', pagina)
    .set('recordsPorPagina', recordsPorPagina);

  return this.http.get<ObraDTO[]>(this.apiUrl, { params });
}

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
  return this.http.get<ObraDTO[]>(this.apiUrl);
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
  return this.http.post<ObraDTO>(this.apiUrl, obra).pipe(
    tap(nuevaObra => {
      const actuales = this.obrasSubject.value;
      this.obrasSubject.next([nuevaObra, ...actuales]);
    })
  );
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
