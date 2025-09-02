import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { GLOBAL } from "./global";

@Injectable({
  providedIn: 'root'
})
export class TareasService {

    public url = GLOBAL.url;

    constructor(
        private _http:HttpClient
      ) { 
        
      }


    listar_tareas_asignadas_usuario(token:any):Observable<any>{
    let headers = new HttpHeaders({'Content-Type':'application/json','Authorization':token});
    return this._http.get(this.url+'listar_tareas_asignadas_usuario', {headers:headers});
  }


  checkSubscription(data: any): Observable<any> {
    return this._http.post(this.url + 'check-subscription', data);
  }
  
  saveSubscription(data: any): Observable<any> {
    return this._http.post(this.url + 'subscribe', data);
  }
}