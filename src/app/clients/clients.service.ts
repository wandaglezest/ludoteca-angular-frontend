import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Clients } from './model/clients';

@Injectable({
  providedIn: 'root'
})
export class ClientsService {

  private baseUrl = 'http://localhost:8080/client';

  constructor(private http: HttpClient) {}

  getClients(): Observable<Clients[]> {
    return this.http.get<Clients[]>(this.baseUrl);
  }

  saveClients(client: Clients): Observable<void> {
    const url = client.id ? `${this.baseUrl}/${client.id}` : this.baseUrl;
    return this.http.put<void>(url, client);
  }

  deleteClients(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}