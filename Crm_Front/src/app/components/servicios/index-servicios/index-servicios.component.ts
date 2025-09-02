import { Component, OnInit } from '@angular/core';
import { ServiciosService } from '../../../services/servicios.service';
import { GLOBAL } from '../../../services/global';
declare var $:any;

@Component({
  selector: 'app-index-servicios',
  templateUrl: './index-servicios.component.html',
  styleUrl: './index-servicios.component.css'
})
export class IndexServiciosComponent implements OnInit {

  public token = localStorage.getItem('token');
  public servicios:Array<any>=[];
  public url = GLOBAL.url;
  public load_estado = false;
  public load_delete = false;

  constructor(
    private _servicioService: ServiciosService,
  ) { }


  ngOnInit(): void {
    this.init_data();
  }

  init_data(){
    this._servicioService.listar_servicios_admin(this.token).subscribe(
      response=>{
        
        this.servicios = response.data;
      }
    );
  }

  set_state(id:any, estado:any){
    this.load_estado = true;
    this._servicioService.cambiar_estado_servicio_admin(id,{estado:estado},this.token).subscribe(
      response=>{
        this.load_estado = false;
        $('#state-'+id).modal('hide');
        this.init_data();
      }
    );
    
  }

  btn_eliminar(id: any) {
    this.load_delete = true; // Muestra indicador de carga
    this._servicioService.eliminar_servicio_admin(id, this.token).subscribe(
      response => {
        if (response.data) {
          $.notify('Lista eliminada correctamente', {
            type: 'success',
            spacing: 10,
            timer: 2000,
            placement: {
              from: 'top',
              align: 'right'
            },
            delay: 1000,
            animate: {
              enter: 'animated ' + 'bounce',
              exit: 'animated ' + 'bounce'
            }
          });
          this.init_data(); // Recarga las listas actualizadas
        } else {
          $.notify('Error al eliminar la lista', {
            type: 'danger',
            spacing: 10,
            timer: 2000,
            placement: {
              from: 'top',
              align: 'right'
            },
            delay: 1000,
            animate: {
              enter: 'animated ' + 'shake',
              exit: 'animated ' + 'shake'
            }
          });
        }
        this.load_delete = false; // Oculta indicador de carga
      },
      error => {
        console.error(error);
        $.notify('Error del servidor al eliminar la lista', {
          type: 'danger',
          spacing: 10,
          timer: 2000,
          placement: {
            from: 'top',
            align: 'right'
          },
          delay: 1000,
          animate: {
            enter: 'animated ' + 'shake',
            exit: 'animated ' + 'shake'
          }
        });
        this.load_delete = false;
      }
    );
  }


}
