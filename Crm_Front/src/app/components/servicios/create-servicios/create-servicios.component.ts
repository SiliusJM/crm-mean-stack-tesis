import { Component } from '@angular/core';
import { ServiciosService } from '../../../services/servicios.service';
import { Router } from '@angular/router';
declare var $:any;

@Component({
  selector: 'app-create-servicios',
  templateUrl: './create-servicios.component.html',
  styleUrl: './create-servicios.component.css'
})
export class CreateServiciosComponent {

  public servicio :any = {};
  public banner :File|any = undefined;
  public token = localStorage.getItem('token');
  public btn_load = false;
  

  constructor(
    private _servicioServices:ServiciosService,
    private _router:Router
  ) {}

  registro(){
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
    }else if (!this.servicio.precio) {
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
    }else if (this.banner == undefined) {
      $.notify('Ingrese la imagen del servicio', { 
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
      this._servicioServices.registro_serviciobase_admin(this.servicio,this.token).subscribe(
        response=>{
          console.log(response);
          this.btn_load = false;
          $.notify('Se registró el servicio correctamente.', { 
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

}
