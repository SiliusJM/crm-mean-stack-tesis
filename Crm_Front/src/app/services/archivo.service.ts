import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { GLOBAL } from "./global";

@Injectable({
  providedIn: 'root'
})
export class ArchivoService {
  private apiUrl = GLOBAL.url;

  constructor(private http: HttpClient) { }

  subirArchivos(clienteId: string, archivos: File[]): Observable<any> {
    const formData = new FormData();
    
    archivos.forEach(archivo => {
      formData.append('archivos', archivo);
    });
    
    return this.http.post(`${this.apiUrl}/cliente/${clienteId}/archivos`, formData);
  }

  obtenerArchivosPorCliente(id: any): Observable<any> {
    return this.http.get(`${this.apiUrl}/cliente/${id}/archivos`);
  }

  getArchivoUrl(archivoId: string): string {
    return `${this.apiUrl}/archivo/${archivoId}`;
  }
}
