import { Injectable } from '@angular/core';
import { Observable } from "rxjs";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { GLOBAL } from "./global";

@Injectable({
  providedIn: 'root'
})
export class ServiciosService {

  public url = GLOBAL.url;

  constructor(
    private _http:HttpClient
  ) { 
    
  }

  registro_serviciobase_admin(data:any, token:any):Observable<any>{
    let headers = new HttpHeaders({'Authorization':token});
    const fd = new FormData();
    fd.append('titulo',data.titulo);
    fd.append('descripcion',data.descripcion);
    fd.append('precio',data.precio.toFixed(2));
    fd.append('banner',data.banner);
    return this._http.post(this.url+'registro_serviciobase_admin/',fd, {headers:headers});
  }

  listar_servicios_admin(token:any):Observable<any>{
    let headers = new HttpHeaders({'Content-Type':'application/json','Authorization':token});
    return this._http.get(this.url+'listar_servicios_admin', {headers:headers});
  }

  obtener_datos_servicio_admin(id:any,token:any):Observable<any>{
    let headers = new HttpHeaders({'Content-Type':'application/json','Authorization':token});
    return this._http.get(this.url+'obtener_datos_servicio_admin/'+id, {headers:headers});
  }

  actualizar_serviciobase_admin(id:any,data:any, token:any):Observable<any>{
    if (data.banner != undefined) {
      let headers = new HttpHeaders({'Authorization':token});
      const fd = new FormData();
      fd.append('titulo',data.titulo);
      fd.append('descripcion',data.descripcion);
      fd.append('precio',data.precio.toFixed(2));
      fd.append('banner',data.banner);
      return this._http.put(this.url+'actualizar_serviciobase_admin/'+id,fd, {headers:headers});
    }else{
      let headers = new HttpHeaders({'Content-Type':'application/json','Authorization':token});
      return this._http.put(this.url+'actualizar_serviciobase_admin/'+id, data, {headers:headers});
    }
  }

  cambiar_estado_servicio_admin(id:any,data:any,token:any):Observable<any>{
    let headers = new HttpHeaders({'Content-Type':'application/json','Authorization':token});
    return this._http.put(this.url+'cambiar_estado_servicio_admin/'+id,data,{headers:headers});
  }

  eliminar_servicio_admin(id:any,token:any):Observable<any>{
    let headers = new HttpHeaders({'Content-Type':'application/json','Authorization':token});
    return this._http.delete(this.url+'eliminar_servicio_admin/'+id, {headers:headers});
  }

}
