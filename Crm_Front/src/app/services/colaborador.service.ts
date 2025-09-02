import { Injectable } from '@angular/core';
import { Observable } from "rxjs";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { GLOBAL } from "./global";

@Injectable({
  providedIn: 'root'
})
export class ColaboradorService {

  public url = GLOBAL.url;

  constructor(
    private _http:HttpClient
  ) { 
    console.log(this.url);
  }

  login_admin(data:any):Observable<any>{
    let headers = new HttpHeaders().set('Content-Type','application/json');
    return this._http.post(this.url+'login_admin',data,{headers:headers});
  }

  registro_colaborador_admin(data:any, token:any):Observable<any>{
    let headers = new HttpHeaders({'Content-Type':'application/json','Authorization':token});
    return this._http.post(this.url+'registro_colaborador_admin',data,{headers:headers});
  }

  listar_asesores_admin(token: any): Observable<any> {
    let headers = new HttpHeaders({
        'Content-Type': 'application/json',
        'Authorization': token
    });
    return this._http.get(this.url + 'listar_asesores_admin', { headers: headers });
}

  listar_colaboradores_admin(token:any):Observable<any>{
    let headers = new HttpHeaders({'Content-Type':'application/json','Authorization':token});
    return this._http.get(this.url+'listar_colaboradores_admin',{headers:headers});
  }

  cambiar_estado_colaborador_admin(id:any,data:any,token:any):Observable<any>{
    let headers = new HttpHeaders({'Content-Type':'application/json','Authorization':token});
    return this._http.put(this.url+'cambiar_estado_colaborador_admin/'+id,data,{headers:headers});
  }

  obtener_datos_colaborador_admin(id:any,token:any):Observable<any>{
    let headers = new HttpHeaders({'Content-Type':'application/json','Authorization':token});
    return this._http.get(this.url+'obtener_datos_colaborador_admin/'+id,{headers:headers});
  }

  editar_colaborador_admin(id:any,data:any,token:any):Observable<any>{
    let headers = new HttpHeaders({'Content-Type':'application/json','Authorization':token});
    return this._http.put(this.url+'editar_colaborador_admin/'+id,data,{headers:headers});
  }

  eliminar_colaborador_admin(id:any,token:any):Observable<any>{
    let headers = new HttpHeaders({'Content-Type':'application/json','Authorization':token});
    return this._http.delete(this.url+'eliminar_colaborador_admin/'+id, {headers:headers});
  }

  cambiar_contrasena_colaborador(id: any, currentPassword: string, newPassword: string, token: any): Observable<any> {
    let headers = new HttpHeaders({'Content-Type': 'application/json', 'Authorization': token});
    let body = { currentPassword, newPassword };
    return this._http.put(this.url + 'cambiar_contrasena_colaborador/' + id, body, {headers: headers});
  }

  cambiar_pass(email: string, password: string, new_password: string, token: any):Observable<any>{
    let headers = new HttpHeaders({'Content-Type':'application/json','Authorization':token});
    let body = { email, password, new_password };
    return this._http.post(this.url+'cambiar_pass',body,{headers:headers});
  }

}
