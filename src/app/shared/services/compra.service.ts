import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ComprobanteCompra } from '../../modelos/Compra.detalle';


@Injectable({ providedIn: 'root' })
export class CompraService {
  private apiUrl = 'http://localhost:5201/api/compras';

  constructor(private http: HttpClient) {}

  solicitarContacto(obraId: number, contacto: any) {
    return this.http.post<any>(`${this.apiUrl}/solicitar-contacto/${obraId}`, contacto); }

  finalizarCompra(usuarioId: number) {
    return this.http.post<ComprobanteCompra>(`${this.apiUrl}/finalizar/${usuarioId}`, {});
  }
  generarComprobante(compraId: number) {
    return this.http.post<ComprobanteCompra>( `${this.apiUrl}/generar-comprobante/${compraId}`, {} ); }
}
