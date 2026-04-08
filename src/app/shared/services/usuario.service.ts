import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { UsuarioDTO } from "../../modelos/usuario";
import { CrearAdminDTO } from "../../modelos/admin";

@Injectable({
  providedIn: 'root'
})
export class UsuariosService {

  private http = inject(HttpClient);

  // Asegúrate que este puerto y ruta coincidan con tu API
  private apiUrl = 'http://localhost:5201/api/Usuarios';

  private getToken(): string {
    const usuario = localStorage.getItem('usuario');
    return usuario ? JSON.parse(usuario).token : '';
  }

  private getHeaders() {
    return { Authorization: `Bearer ${this.getToken()}` };
  }

  // ============================
  // OBTENER TODOS LOS USUARIOS
  // ============================
  obtenerUsuarios(): Observable<UsuarioDTO[]> {
    return this.http.get<UsuarioDTO[]>(this.apiUrl,  { headers: this.getHeaders() });
  }

  // ============================
  // OBTENER USUARIO POR ID
  // ============================
  obtenerUsuario(id: number): Observable<UsuarioDTO> {
    return this.http.get<UsuarioDTO>(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
  }

  // ============================
// CREAR ADMIN (SOLO ADMIN)
// ============================
crearAdmin(admin: CrearAdminDTO): Observable<any> {
  return this.http.post(
    `${this.apiUrl}/crear-admin`,
    admin,  { headers: this.getHeaders() }
  );
}

  // ============================
  // ACTUALIZAR USUARIO
  // ============================
  actualizarUsuario(usuario: UsuarioDTO): Observable<void> {
    return this.http.put<void>(
      `${this.apiUrl}/${usuario.usuarioId}`,
      usuario,  { headers: this.getHeaders() }
    );
  }

  // ============================
  // ELIMINAR USUARIO
  // ============================
  eliminarUsuario(usuarioId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${usuarioId}`,  { headers: this.getHeaders() });
  }

  // Servicio Angular
cambiarEstado(usuarioId: number, estado: boolean): Observable<any> {
  return this.http.put(`${this.apiUrl}/${usuarioId}/estado`, estado, { headers: this.getHeaders() });
}


}


