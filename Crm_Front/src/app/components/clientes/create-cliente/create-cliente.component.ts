import { Component, OnInit } from '@angular/core';
import { ClienteService } from '../../../services/cliente.service';
import { Route, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
declare var $:any;

@Component({
  selector: 'app-create-cliente',
  templateUrl: './create-cliente.component.html',
  styleUrl: './create-cliente.component.css'
})
export class CreateClienteComponent implements OnInit{

  [key: string]: any;
  public cliente : any = {
    typeService: '',
    rol: '',
    pais: '',
    canal: '',
    fecha_creacion: '',
    cuentaMunicipalUsuario: '',
    cuentaMunicipalContrasena: '',
    numeroCedula: '',
    ciudad: '',
    codigoCatastral: '',
    genero: '',
    email: '',
  };
  public predios: File | any = undefined;
  public copiaCedula: File | any = undefined;
  public escrituras: File | any = undefined;
  public planos: File | any = undefined;

  public btn_registrar = false;
  public token : any = localStorage.getItem('token');

  constructor(
    private _clienteService: ClienteService,
    private _router: Router
  ) { }

  ngOnInit(): void {
    this.cliente.fecha_creacion = new Date().toISOString().split('T')[0]; // Establecer la fecha de creación
  }

  convertirAMayusculas(campo: string) {
    if (this.cliente[campo]) {
      this.cliente[campo] = this.cliente[campo].toUpperCase();
    }
  }

  registrar(registroForm: any) {
    console.log(registroForm);

    if (!registroForm.value.nombres) {
      $.notify('Complete los nombres del cliente.', {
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

    } else if (!registroForm.value.apellidos) {
      $.notify('Complete los apellidos del cliente.', {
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

    } /* else if (!registroForm.value.email) {
      $.notify('Complete el email del cliente.', {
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

    } */ else if (!registroForm.value.telefono) {
      $.notify('Ingrese el teléfono del cliente.', {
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

    } else if (!registroForm.value.typeService) {
      $.notify('Complete el Tipo de Servicio.', {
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

    } else if (!registroForm.value.canal) {    
      $.notify('Ingrese el canal.', { 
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

    }else {
      this.btn_registrar = true;
      this.cliente.asesor = localStorage.getItem('_id');
      this._clienteService.registro_cliente_admin(this.cliente, this.token).subscribe(
        response=>{
          if (response.data == undefined) {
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
                  enter: 'animated ' + 'bounce',
                  exit: 'animated ' + 'bounce'
              }
            });
            this.btn_registrar = false;
          }else{
            this.btn_registrar = false;
            $.notify('Se registró el nuevo cliente', { 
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
            this._router.navigate(['/cliente']);
            
          }
          
        }
      );
    }
    
  } 

  fileEventChange(event: any, campo: string): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
        const file: File = input.files[0];

        // Validar tamaño de archivo (máximo 7MB)
        if (file.size <= 7000000) {
            // Validar que el archivo sea un PDF
            if (file.type === 'application/pdf') {
                // Asignar el archivo al campo correspondiente
                this[campo] = file;
                this.cliente[campo] = file;
                $.notify('Archivo cargado', {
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
            } else {
                // Si no es un archivo PDF, mostramos un error
                this.mostrarError('Solo se permite la selección de archivos PDF');
                this[campo] = undefined;
            }
        } else {
            // Si el archivo es demasiado grande
            this.mostrarError('El archivo no debe superar los 7MB');
            this[campo] = undefined;
        }
    }
  }

  // Método para mostrar errores reutilizable
  mostrarError(mensaje: string): void {
      $.notify(mensaje, { 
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
