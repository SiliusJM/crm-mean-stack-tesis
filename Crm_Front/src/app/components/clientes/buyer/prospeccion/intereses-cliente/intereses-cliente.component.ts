import { Component, OnInit, EventEmitter, Output } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ClienteService } from '../../../../../services/cliente.service';
import { ArchivoService } from '../../../../../services/archivo.service';

declare var $: any;

@Component({
  selector: 'app-intereses-cliente',
  templateUrl: './intereses-cliente.component.html',
  styleUrl: './intereses-cliente.component.css'
})
export class InteresesClienteComponent implements OnInit {

  public cliente: any = {
      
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
    private _router: Router,
    private archivoService: ArchivoService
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

        if (this.id) {
          this.cargarArchivos();
        }
      }

      ngOnChanges(): void {
        if (this.id) {
          this.cargarArchivos();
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

      @Output() archivosCargados = new EventEmitter<void>();
      archivosSeleccionados: File[] = [];
      subiendoArchivos = false;
      mensaje: string = '';
      error: string = '';

      onFileSelected(event: any): void {
        const files = event.target.files;
        if (files) {
          this.archivosSeleccionados = Array.from(files);
        }
      }

      subirArchivos(): void {
        if (this.archivosSeleccionados.length === 0) {
          this.error = 'Por favor seleccione al menos un archivo';
          return;
        }
    
        this.subiendoArchivos = true;
        this.mensaje = '';
        this.error = '';
    
        this.archivoService.subirArchivos(this.id, this.archivosSeleccionados)
          .subscribe(
            response => {
              $.notify('Archivos subidos correctamente', {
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
              this.mensaje = 'Archivos subidos correctamente';
              this.archivosSeleccionados = [];
              this.subiendoArchivos = false;
              // Emitir evento para actualizar la lista de archivos
              this.archivosCargados.emit();
            },
            error => {
              $.notify('Error al subir archivos: ' + error.message, {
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
              this.error = 'Error al subir archivos: ' + error.message;
              this.subiendoArchivos = false;
            }
          );
      }

      archivos: any[] = [];
      cargando = false;
      
      cargarArchivos(): void {
        this.cargando = true;
        this.error = '';
        
        this.archivoService.obtenerArchivosPorCliente(this.id)
          .subscribe(
            response => {
              this.archivos = response.archivos;
              this.cargando = false;
            },
            error => {
              this.error = 'Error al cargar archivos';
              console.error('Error al cargar archivos:', error);
              this.cargando = false;
            }
          );
      }
    
      getArchivoUrl(archivoId: string): string {
        return this.archivoService.getArchivoUrl(archivoId);
      }
    
      esPdf(tipo: string): boolean {
        return tipo.toLowerCase() === 'pdf';
      }
      
}
