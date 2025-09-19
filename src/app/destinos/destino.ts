import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Destino } from '../../models/destino';

@Injectable({
  providedIn: 'root'
})
export class DestinoService  {
  private apiUrl = 'https://localhost:7207/api/Destinoes'
   constructor(private http: HttpClient) { }

  getDestinos(): Observable<Destino[]> {
    return this.http.get<Destino[]>(this.apiUrl);
  }

  getDestino(id: number): Observable<Destino> {
    return this.http.get<Destino>(`${this.apiUrl}/${id}`);
  }

  addDestino(destino: Destino): Observable<Destino> {
    return this.http.post<Destino>(this.apiUrl, destino);
  }

  updateDestino(id: number, destino: Destino): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, destino);
  }

  deleteDestino(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
  }