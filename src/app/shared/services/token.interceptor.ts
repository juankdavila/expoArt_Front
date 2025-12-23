import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler } from '@angular/common/http';
import { AuthService } from './auth.service';

@Injectable()
export class TokenInterceptor implements HttpInterceptor {
  constructor(private authService: AuthService) {}

  intercept(req: HttpRequest<any>, next: HttpHandler) {
  const token = this.authService.usuarioActual?.token;
  console.log('Token en interceptor:', token);

  let cloned = req;
  if (token) {
    cloned = req.clone({
      setHeaders: { Authorization: `Bearer ${token}` }
    });
  }

  // Debug extra
  console.log('➡️ URL:', cloned.url);
  console.log('➡️ Method:', cloned.method);
  console.log('➡️ Headers:', cloned.headers.keys().map(k => `${k}: ${cloned.headers.get(k)}`));
  if (cloned.method === 'POST') {
    console.log('➡️ Body:', cloned.body);
  }

  return next.handle(cloned);
}
}
