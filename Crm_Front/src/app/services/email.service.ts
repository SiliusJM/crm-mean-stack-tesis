import { Injectable } from '@angular/core';
import { Observable } from "rxjs";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { GLOBAL } from "./global";

@Injectable({
  providedIn: 'root'
})
export class EmailService {

  public url = GLOBAL.url;

  constructor(
    private _http:HttpClient
  ) { 
    
  }

  obtener_listas_contactos(token:any):Observable<any>{
    let headers = new HttpHeaders({'Content-Type':'application/json','Authorization':token});
    return this._http.get(this.url+'obtener_listas_contactos', {headers:headers});
  }

  registrar_lista_contacto(data:any,token:any):Observable<any>{
    let headers = new HttpHeaders({'Content-Type':'application/json','Authorization':token});
    return this._http.post(this.url+'registrar_lista_contacto',data, {headers:headers});
  }

  importar_contactos(data:any,token:any):Observable<any>{
    let headers = new HttpHeaders({'Content-Type':'application/json','Authorization':token});
    return this._http.post(this.url+'importar_contactos',data, {headers:headers});
  }

  obtener_contacto_lista(id:any,token:any):Observable<any>{
    let headers = new HttpHeaders({'Content-Type':'application/json','Authorization':token});
    return this._http.get(this.url+'obtener_contacto_lista/'+id, {headers:headers});
  }

  eliminar_lista_contact(id:any,token:any):Observable<any>{
    let headers = new HttpHeaders({'Content-Type':'application/json','Authorization':token});
    return this._http.delete(this.url+'eliminar_lista_contact/'+id, {headers:headers});
  }

  obtener_camapigns(token:any):Observable<any>{
    let headers = new HttpHeaders({'Content-Type':'application/json','Authorization':token});
    return this._http.get(this.url+'obtener_camapigns', {headers:headers});
  }

  crear_camapigns(data:any,token:any):Observable<any>{
    let headers = new HttpHeaders({'Content-Type':'application/json','Authorization':token});
    return this._http.post(this.url+'crear_camapigns',data, {headers:headers});
  }

  send_email_campaigns(data:any,token:any):Observable<any>{
    let headers = new HttpHeaders({'Content-Type':'application/json','Authorization':token});
    return this._http.post(this.url+'send_email_campaigns' ,data, {headers:headers});
  }

  eliminar_campaign(id:any,token:any):Observable<any>{
    let headers = new HttpHeaders({'Content-Type':'application/json','Authorization':token});
    return this._http.delete(this.url+'eliminar_campaign/'+id, {headers:headers});
  }
  
}
