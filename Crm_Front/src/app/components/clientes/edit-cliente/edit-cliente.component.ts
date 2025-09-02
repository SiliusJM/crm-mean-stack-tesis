import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ClienteService } from '../../../services/cliente.service';

declare var $: any;

@Component({
  selector: 'app-edit-cliente',
  templateUrl: './edit-cliente.component.html',
  styleUrls: ['./edit-cliente.component.css']
})
export class EditClienteComponent implements OnInit {

  public cliente: any = {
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

  public btn_actualizar = false;
  public token: any = localStorage.getItem('token');
  public id = '';
  public load_data = true;
  public data = false;

  constructor(
    private _route: ActivatedRoute,
    private _clienteService: ClienteService,
    private _router: Router
  ) { }

  ngOnInit(): void {
    this._route.params.subscribe(
      params => {
        this.id = params['id'];
        this.load_data = true;
        this._clienteService.obtener_datos_cliente_admin(this.id, this.token).subscribe(
          response => {
            if (response.data != undefined) {
              this.cliente = response.data;
              this.data = true;
              this.load_data = false;
            } else {
              this.data = false;
              this.load_data = false;
            }
          }
        );
      }
    );
  }

  actualizar(actualizarForm: any) {
    // Verificar qué campos están inválidos
    if (actualizarForm.form.valid) {
      this.btn_actualizar = true;
      const formData = new FormData();
      for (const key in this.cliente) {
          if (this.cliente.hasOwnProperty(key)) {
              let value = this.cliente[key];

              // Asegurarte de enviar solo el _id en el campo asesor
              if (key === 'asesor' && typeof value === 'object') {
                  value = value._id;
              }

              // No enviar campos undefined o null
              if (value !== undefined && value !== null) {
                  formData.append(key, value);
              }
          }
      }

      this._clienteService.editar_cliente_admin(this.id, formData, this.token).subscribe(
          response => {
            if (response.data == undefined) {
              $.notify('Error al actualizar el cliente', {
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
              this.btn_actualizar = false;
            } else {
              $.notify('Cliente actualizado correctamente', {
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
              this._router.navigate(['/cliente']);
            }
          }
      );
    } else {
      // Mostrar qué campos están inválidos
      const invalidFields = [];
      for (const field in actualizarForm.form.controls) {
          if (actualizarForm.form.controls[field].invalid) {
              invalidFields.push(field);
          }
      }

      $.notify(`Complete correctamente los datos. Campos inválidos: ${invalidFields.join(', ')}`, {
          type: 'danger',
          spacing: 10,
          timer: 3000,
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

  fileEventChange(event: any, campo: string): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
        const file: File = input.files[0];

        // Validar tamaño de archivo (máximo 7MB)
        if (file.size <= 7000000) {
            // Validar que el archivo sea un PDF
            if (file.type === 'application/pdf') {
                // Asignar el archivo al campo correspondiente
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
                this.cliente[campo] = undefined;
            }
        } else {
            // Si el archivo es demasiado grande
            this.mostrarError('El archivo no debe superar los 7MB');
            this.cliente[campo] = undefined;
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

  getFileUrl(fileName: string, folder: string): string {
    if (fileName && fileName !== 'undefined') {
      return `${this._clienteService.url}uploads/${folder}/${fileName}`;
    }
    return ''; // Retorna una cadena vacía si el archivo no existe
  }

  convertirAMayusculas(campo: string) {
    if (this.cliente[campo]) {
      this.cliente[campo] = this.cliente[campo].toUpperCase();
    }
  }
  
}
