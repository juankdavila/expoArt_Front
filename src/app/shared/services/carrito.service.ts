import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { CarritoDetalleDTO } from '../../modelos/carrito.detalle';

@Injectable({
  providedIn: 'root',
})
export class CarritoService {
  private apiUrl = 'http://localhost:5201/api'; // Ajusta el puerto si cambia

  // ⭐ BehaviorSubject para manejar la lista de carrito en tiempo real
  private listaCarrito = new BehaviorSubject<CarritoDetalleDTO[]>([]);
  listaCarrito$ = this.listaCarrito.asObservable(); // Observable público para suscribirse

  constructor(private http: HttpClient) {}

  // ===============================
  // 1. Obtener carrito del usuario
  // ===============================
  obtenerCarrito(usuarioId: number): Observable<any> {
    const usuario = JSON.parse(localStorage.getItem('usuario') || '{}');
    return this.http.get(`${this.apiUrl}/Carrito/usuario/${usuarioId}`, {
      headers: {
        Authorization: `Bearer ${usuario.token}`,
      },
    });
  }

  // ===============================
  // 2. Agregar obra al carrito
  // ===============================
  agregarObra(carritoId: number, obraId: number): Observable<any> {
    const usuario = JSON.parse(localStorage.getItem('usuario') || '{}');

    if (!usuario.token) {
      throw new Error('Usuario no autenticado o token inválido');
    }

    const detalle = { carritoId, obraId, cantidad: 1 };

    return this.http
      .post(`${this.apiUrl}/CarritoDetalle/agregar`, detalle, {
        headers: { Authorization: `Bearer ${usuario.token}` },
      })
      .pipe(
        tap(() => {
          // Opcional: actualizar la lista local después de agregar
          this.obtenerItems(carritoId).subscribe();
        })
      );
  }

  // ===============================
  // 3. Obtener items del carrito
  // ===============================
  obtenerItems(carritoId: number): Observable<CarritoDetalleDTO[]> {
    const usuario = JSON.parse(localStorage.getItem('usuario') || '{}');
    return this.http
      .get<CarritoDetalleDTO[]>(`${this.apiUrl}/CarritoDetalle/carrito/${carritoId}`, {
        headers: { Authorization: `Bearer ${usuario.token}` },
      })
      .pipe(
        tap((items) => {
          // Actualiza la lista local y notifica a todos los componentes suscritos
          this.listaCarrito.next(items);
        })
      );
  }

  // ===============================
  // 4. Eliminar item del carrito
  // ===============================
  eliminarItem(detalleId: number, carritoId?: number): Observable<any> {
    const usuario = JSON.parse(localStorage.getItem('usuario') || '{}');
    return this.http.delete(`${this.apiUrl}/CarritoDetalle/${detalleId}`, {
      headers: { Authorization: `Bearer ${usuario.token}` },
    }).pipe(
      tap(() => {
        // Actualizar lista local si carritoId es proporcionado
        if (carritoId) {
          this.obtenerItems(carritoId).subscribe();
        }
      })
    );
  }

  // ===============================
  // 5. Vaciar carrito
  // ===============================
  vaciarCarrito(carritoId: number): Observable<any> {
    const usuario = JSON.parse(localStorage.getItem('usuario') || '{}');
    return this.http.delete(`${this.apiUrl}/Carrito/vaciar/${carritoId}`, {
      headers: { Authorization: `Bearer ${usuario.token}` },
    }).pipe(
      tap(() => {
        // Limpiar lista local
        this.listaCarrito.next([]);
      })
    );
  }

  cargarCarritoUsuario(usuarioId: number): void {
  this.obtenerCarrito(usuarioId).subscribe(carrito => {
    this.obtenerItems(carrito.carritoId).subscribe();
  });
}


  // ===============================
  // 6. Cantidad de items en carrito
  // ===============================
  actualizarCantidad(detalleId: number, cantidad: number) {
  return this.http.put(
    `${this.apiUrl}/carritodetalle/${detalleId}`,
    { cantidad }
  );
}

cantidadItems(): number {
  return this.listaCarrito.getValue().length;
}


}
