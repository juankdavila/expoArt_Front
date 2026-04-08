//src/app/services/pagos.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PagosDTO } from '../../modelos/pagos'; // define la interfaz

@Injectable({ providedIn: 'root' })
export class PagosService {
private baseUrl = 'http://localhost:5201/api/MetodoPago';

  constructor(private http: HttpClient) { }
// 🔹 Obtener pagos de un usuario
  getPagosUsuario(usuarioId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/usuario/${usuarioId}`);
  }

  // 🔹 Obtener bancos disponibles
  getBancos(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/bancos`);
  }

  // 🔹 Realizar pago real
  realizarPago(compraId: number, pagoDTO: PagosDTO): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/realizar/${compraId}`, pagoDTO);
  }

}
