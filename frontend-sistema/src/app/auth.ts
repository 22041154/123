import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:3000/auth/login';

  constructor(private http: HttpClient) {}

  login(usuario: string, password: string): Observable<any> {
    return this.http.post<any>(this.apiUrl, { usuario, password }).pipe(
      tap(respuesta => {
        if (respuesta.access_token) {
          localStorage.setItem('token', respuesta.access_token);
        }
      })
    );
  }

  estaLogueado(): boolean {
    return !!localStorage.getItem('token');
  }

  obtenerUsuariosDeMiDepto(deptoId: number): Observable<any[]> {
  return this.http.get<any[]>(`http://localhost:3000/auth/usuarios/${deptoId}`);
}

registrarAuxiliar(datos: any, deptoId: number): Observable<any> {
  return this.http.post(`http://localhost:3000/auth/registrar/${deptoId}`, datos);
}
}