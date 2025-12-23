import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private apiUrl = 'http://localhost:5201/api/auth';
  private http = inject(HttpClient);
  private router = inject(Router);
  usuario: any = null;

  public usuarioSubject = new BehaviorSubject<any>(null);
  usuario$ = this.usuarioSubject.asObservable();

  constructor() {
  const usuario = localStorage.getItem('usuario');
  if (usuario) {
    this.usuarioSubject.next(JSON.parse(usuario));
  }
}


  get usuarioActual() {
  return this.usuarioSubject.getValue();
}


  register(nombre: string, email: string, contrasena: string, claveAdmin?: string) {
  return this.http.post(`${this.apiUrl}/register`, {
    Nombre: nombre,
    Email: email,
    Contrasena: contrasena,
    ClaveAdmin: claveAdmin
  });
}


  login(email: string, contrasena: string): Observable<any> {
    return this.http
      .post<any>(`${this.apiUrl}/login`, { email, contrasena })
      .pipe(
        tap(res => {
  const usuario = {
    id: res.usuarioId,
    nombre: res.nombre,
    email: res.email,
    rol: res.rol,
    token: res.token   // 🔑 añadir aquí
  };

  localStorage.setItem('usuario', JSON.stringify(usuario));
  this.usuarioSubject.next(usuario);
})

      );
  }

  logout() {
    localStorage.removeItem('usuario');
    this.usuarioSubject.next(null);
    this.router.navigate(['/login']);
  }
}
