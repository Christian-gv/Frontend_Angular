import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Turista } from '../../models/turista';

@Injectable({
  providedIn: 'root'
})
export class TuristaService  {
   private apiUrl = 'https://localhost:7207/api/Turistas'; // Asegúrate de que esta URL coincida con la de tu controlador TuristasController

  constructor(private http: HttpClient) { }

  getTuristas(): Observable<Turista[]> {
    return this.http.get<Turista[]>(this.apiUrl);
  }

  getTurista(id: number): Observable<Turista> {
    return this.http.get<Turista>(`${this.apiUrl}/${id}`);
  }

  addTurista(turista: Turista): Observable<Turista> {
    return this.http.post<Turista>(this.apiUrl, turista);
  }

  updateTurista(id: number, turista: Turista): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, turista);
  }

  deleteTurista(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}