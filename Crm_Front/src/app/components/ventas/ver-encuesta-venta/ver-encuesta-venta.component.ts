import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ClienteService } from '../../../services/cliente.service';

@Component({
  selector: 'app-ver-encuesta-venta',
  templateUrl: './ver-encuesta-venta.component.html',
  styleUrl: './ver-encuesta-venta.component.css'
})
export class VerEncuestaVentaComponent implements OnInit {

  public id = '';
  public token = localStorage.getItem('token');

  public load_data = true;
  public data = false;

  public encuesta : any = {};

  constructor(
    private _route:ActivatedRoute,
    private _clienteServices: ClienteService,
  ) { }

  ngOnInit(): void {
    this._route.params.subscribe(
      params=>{
        this.id = params['id'];
        this.init_encuesta();
      }
    );
  }

  init_encuesta(){
    this.load_data = true;
    this._clienteServices.obtener_encuesta_cliente_admin(this.id, this.token).subscribe(
      response=>{
        if (response.data != undefined) {
          this.data = true;
          this.encuesta = response.data;
        }else{
          this.data = false;
        }

        this.load_data = false;
      },
    );
  }

}
