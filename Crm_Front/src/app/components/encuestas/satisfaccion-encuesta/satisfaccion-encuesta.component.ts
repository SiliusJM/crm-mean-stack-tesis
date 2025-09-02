import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { jwtDecode } from "jwt-decode";
import { ClienteService } from '../../../services/cliente.service';
declare var $:any;

@Component({
  selector: 'app-satisfaccion-encuesta',
  templateUrl: './satisfaccion-encuesta.component.html',
  styleUrl: './satisfaccion-encuesta.component.css'
})
export class SatisfaccionEncuestaComponent implements OnInit {

  public token_route = '';
  public data : any = {};
  public expiracion = false;
  public send = false;

  public pregunta_1 = '';
  public pregunta_2 = '';
  public pregunta_3 = '';
  public pregunta_4 = '';
  public pregunta_5 = '';
  public pregunta_6 = '';

  constructor(
    private _route:ActivatedRoute,
    private _clienteServices: ClienteService,
  ) { }

  ngOnInit(): void {
    this._route.params.subscribe(
      (params)=>{
        this.token_route = params['token'];
        this.data = jwtDecode(this.token_route);
        let today_timestamps = Date.parse(new Date().toString())/1000;
        if (today_timestamps > this.data.exp) {
          this.expiracion = true;
        }else{
          this.expiracion = false;
        }
        console.log(today_timestamps);  
      });
  }

  enviar_encuest(){
    if (!this.pregunta_1) {
      $.notify('Responda la pregunta 1 por favor.', {
        type: 'danger',
        spacing: 10,
        timer: 2000,
        placement: {
          from: 'top',
          align: 'right'
        },
        delay: 1000,
        animate: {
          enter: 'animated bounce',
          exit: 'animated bounce'
        }
      });
    }else if (!this.pregunta_2) {
      $.notify('Responda la pregunta 2 por favor.', {
        type: 'danger',
        spacing: 10,
        timer: 2000,
        placement: {
          from: 'top',
          align: 'right'
        },
        delay: 1000,
        animate: {
          enter: 'animated bounce',
          exit: 'animated bounce'
        }
      });
    }else if (!this.pregunta_3) {
      $.notify('Responda la pregunta 3 por favor.', {
        type: 'danger',
        spacing: 10,
        timer: 2000,
        placement: {
          from: 'top',
          align: 'right'
        },
        delay: 1000,
        animate: {
          enter: 'animated bounce',
          exit: 'animated bounce'
        }
      });
    }else if (!this.pregunta_4) {
      $.notify('Responda la pregunta 4 por favor.', {
        type: 'danger',
        spacing: 10,
        timer: 2000,
        placement: {
          from: 'top',
          align: 'right'
        },
        delay: 1000,
        animate: {
          enter: 'animated bounce',
          exit: 'animated bounce'
        }
      });
    }else if (!this.pregunta_5) {
      $.notify('Responda la pregunta 5 por favor.', {
        type: 'danger',
        spacing: 10,
        timer: 2000,
        placement: {
          from: 'top',
          align: 'right'
        },
        delay: 1000,
        animate: {
          enter: 'animated bounce',
          exit: 'animated bounce'
        }
      });
    }else if (!this.pregunta_6) {
      $.notify('Responda la pregunta 6 por favor.', {
        type: 'danger',
        spacing: 10,
        timer: 2000,
        placement: {
          from: 'top',
          align: 'right'
        },
        delay: 1000,
        animate: {
          enter: 'animated bounce',
          exit: 'animated bounce'
        }
      });
    }else{
      let data = {
        pregunta_1 : this.pregunta_1,
        pregunta_2 : this.pregunta_2,
        pregunta_3 : this.pregunta_3,
        pregunta_4 : this.pregunta_4,
        pregunta_5 : this.pregunta_5,
        pregunta_6 : this.pregunta_6,
        venta: this.data.venta,
        cliente: this.data.cliente,
      
      }

      this._clienteServices.enviar_encuesta_admin(data).subscribe(
        response=>{
          console.log(response);
          if(response.data != undefined){
            $.notify('Se envió la encuesta correctamente.', {
              type: 'success',
              spacing: 10,
              timer: 2000,
              placement: {
                from: 'top',
                align: 'right'
              },
              delay: 1000,
              animate: {
                enter: 'animated bounce',
                exit: 'animated bounce'
              }
            });
            this.send = true;
          }else{
            $.notify(response.message, {
              type: 'danger',
              spacing: 10,
              timer: 2000,
              placement: {
                from: 'top',
                align: 'right'
              },
              delay: 1000,
              animate: {
                enter: 'animated bounce',
                exit: 'animated bounce'
              }
            });
          }
        }
      );
    
    }
  }

}
