import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ServiciosService } from '../../../services/servicios.service';
declare var $:any;

@Component({
  selector: 'app-edit-servicios',
  templateUrl: './edit-servicios.component.html',
  styleUrl: './edit-servicios.component.css'
})
export class EditServiciosComponent implements OnInit {

  public servicio:any = {};
  public id = '';
  public btn_load = false;
  public token = localStorage.getItem('token');
  public banner :File|any = undefined;

  constructor(
    private _route:ActivatedRoute,
    private _servicioServices:ServiciosService,
    private _router:Router
  ) { }

  ngOnInit(): void {
    this._route.params.subscribe(
      params=>{
        this.id = params['id'];
        this.init_data();
      }
    );
  }

  init_data(){
    this._servicioServices.obtener_datos_servicio_admin(this.id,this.token).subscribe(
      response=>{
        this.servicio = response.data;
        this.servicio.banner = undefined;
      }
    );
  }

  fileEventChange(event:any):void{
    
    var file : any;

    if (event.target.files && event.target.files[0]) {
      file = <File>event.target.files[0];

      if (file.size <= 7000000) {
        if (file.type == 'image/jpeg'||file.type == 'image/png'||file.type == 'image/webp'||file.type == 'image/jpg') {
          this.banner = file;
          this.servicio.banner = this.banner;
        }else{
          $.notify('Solo se permite la seleccion de imagen', { 
            type: 'danger',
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
          this.banner = undefined;
        }
      }else{
        $.notify('La imagen no debe superar los 7MB', { 
          type: 'danger',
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
        this.banner = undefined;
      }
    }
    
  }

  actualizar(){
    if (!this.servicio.titulo) {
      $.notify('Ingrese el título del servicio', { 
        type: 'danger',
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
    }else if (!this.servicio.descripcion) {
      $.notify('Ingrese la descripción del servicio', { 
        type: 'danger',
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
    }else if (!this.servicio.descripcion) {
      $.notify('Ingrese el precio del servicio', { 
        type: 'danger',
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
    }else{
      this.btn_load = true;
      this._servicioServices.actualizar_serviciobase_admin(this.id,this.servicio,this.token).subscribe(
        response=>{
          console.log(response);
          this.btn_load = false;
          $.notify('Se actualizó el servicio correctamente.', { 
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
          this._router.navigate(['/servicios'])
        }
      );
    }
  }

}
