import { Injectable } from '@angular/core';
import { Observable } from "rxjs";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { GLOBAL } from "./global";

@Injectable({
  providedIn: 'root'
})
export class ClienteService {

  public url = GLOBAL.url;

  constructor(
    private _http: HttpClient
  ) { 
    console.log(this.url);
  }

  registro_cliente_admin(data: any, token: any): Observable<any> {
    let headers = new HttpHeaders({ 'Authorization': token });
    const fd = new FormData();
    fd.append('nombres', data.nombres);
    fd.append('apellidos', data.apellidos);
    fd.append('email', data.email);
    fd.append('fullnames', data.fullnames);
    fd.append('telefono', data.telefono);
    fd.append('typeService', data.typeService);
    fd.append('pais', data.pais);
    fd.append('ciudad', data.ciudad);
    fd.append('codigoCatastral', data.codigoCatastral);
    fd.append('copiaCedula', data.copiaCedula);
    fd.append('predios', data.predios);
    fd.append('escrituras', data.escrituras);
    fd.append('planos', data.planos);
    fd.append('numeroCedula', data.numeroCedula);
    fd.append('canal', data.canal);
    fd.append('asesor', data.asesor);
    fd.append('cuentaMunicipalUsuario', data.cuentaMunicipalUsuario);
    fd.append('cuentaMunicipalContrasena', data.cuentaMunicipalContrasena);
    fd.append('genero', data.genero);
    fd.append('fecha_creacion', data.fecha_creacion);
    return this._http.post(this.url + 'registro_cliente_admin/', fd, { headers: headers });
  }

  listar_clientes_admin(filtro: any, token: any): Observable<any> {
    let headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': token });
    return this._http.get(this.url + 'listar_clientes_admin/' + filtro, { headers: headers });
  }

  obtener_datos_cliente_admin(id: any, token: any): Observable<any> {
    let headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': token });
    return this._http.get(this.url + 'obtener_datos_cliente_admin/' + id, { headers: headers });
  }

  editar_cliente_admin(id: any, data: any, token: any): Observable<any> {
    let headers = new HttpHeaders({ 'Authorization': token });
    const fd = new FormData();
    fd.append('nombres', data.nombres);
    fd.append('apellidos', data.apellidos);
    fd.append('email', data.email);
    fd.append('fullnames', data.fullnames);
    fd.append('telefono', data.telefono);
    fd.append('typeService', data.typeService);
    fd.append('pais', data.pais);
    fd.append('ciudad', data.ciudad);
    fd.append('codigoCatastral', data.codigoCatastral);
    fd.append('copiaCedula', data.copiaCedula);
    fd.append('predios', data.predios);
    fd.append('escrituras', data.escrituras);
    fd.append('planos', data.planos);
    fd.append('numeroCedula', data.numeroCedula);
    fd.append('canal', data.canal);
    fd.append('asesor', data.asesor);
    fd.append('cuentaMunicipalUsuario', data.cuentaMunicipalUsuario);
    fd.append('cuentaMunicipalContrasena', data.cuentaMunicipalContrasena);
    fd.append('genero', data.genero);
    return this._http.put(this.url + 'editar_cliente_admin/' + id, data, { headers: headers });
  }

  listar_clientes_modal_admin(filtro: string, token: any): Observable<any> {
    let headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': token });
    if (filtro && filtro.trim() !== '') {
      return this._http.get(this.url + 'listar_clientes_modal_admin/' + filtro, { headers: headers });
    } else {
      return this._http.get(this.url + 'listar_ultimos_clientes/', { headers: headers });
    }
  }

  crear_llamada_prospeccion_admin(data: any, token: any): Observable<any> {
    let headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': token });
    return this._http.post(this.url + 'crear_llamada_prospeccion_admin/', data, { headers: headers });
  }

  listar_llamadas_prospeccion_admin(id: any, token: any): Observable<any> {
    let headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': token });
    return this._http.get(this.url + 'listar_llamadas_prospeccion_admin/' + id, { headers: headers });
  }

  cambiar_estado_cliente_admin(id:any,data:any,token:any):Observable<any>{
    let headers = new HttpHeaders({'Content-Type':'application/json','Authorization':token});
    return this._http.put(this.url+'cambiar_estado_cliente_admin/'+id,data,{headers:headers});
  }
  
  crear_correo_prospeccion_admin(data: any, token: any): Observable<any> {
    let headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': token });
    return this._http.post(this.url + 'crear_correo_prospeccion_admin/', data, { headers: headers });
  }

  listar_correos_prospeccion_admin (id: any, token: any): Observable<any> {
    let headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': token });
    return this._http.get(this.url + 'listar_correos_prospeccion_admin/' + id, { headers: headers });
  }

  crear_tarea_prospeccion_admin(data: any, token: any): Observable<any> {
    let headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': token });
    return this._http.post(this.url + 'crear_tarea_prospeccion_admin/', data, { headers: headers });
  }

  listar_tareas_prospeccion_admin(id: any, token: any): Observable<any> {
    let headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': token });
    return this._http.get(this.url + 'listar_tareas_prospeccion_admin/' + id, { headers: headers });
  }

  marcar_tarea_prospeccion_admin(id: any, token: any): Observable<any> {
    let headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': token });
    return this._http.put(this.url + 'marcar_tarea_prospeccion_admin/'+id, {}, { headers: headers });
  }
  listar_actividades_prospeccion_admin(id: any, token: any): Observable<any> {
    let headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': token });
    return this._http.get(this.url + 'listar_actividades_prospeccion_admin/' + id, { headers: headers });
  }

  generar_token_encuesta_admin(venta: any, cliente: any, token: any): Observable<any> {
    let headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': token });
    return this._http.get(this.url + 'generar_token_encuesta_admin/' + venta + '/' + cliente, { headers: headers });
  }

  enviar_encuesta_admin(data:any):Observable<any>{
    let headers = new HttpHeaders({'Content-Type':'application/json'});
    return this._http.post(this.url+'enviar_encuesta_admin/',data,{headers:headers});
  }

  obtener_encuesta_cliente_admin(id: any, token: any): Observable<any> {
    let headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': token });
    return this._http.get(this.url + 'obtener_encuesta_cliente_admin/' + id, { headers: headers });
  }
}
