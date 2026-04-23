import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CensoService {
  private apiUrl = 'http://localhost:3000/censo/progreso';

  constructor(private http: HttpClient) {}

  guardarAvance(departamentoId: number, paso: number, datos: any): Observable<any> {
    return this.http.post(this.apiUrl, { departamentoId, paso, datos });
  }
  obtenerAvance(departamentoId: number): Observable<any> {
    return this.http.get(`http://localhost:3000/censo/${departamentoId}`);
  }
}