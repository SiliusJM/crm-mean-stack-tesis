import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ClienteService } from '../../../../../services/cliente.service';
declare var $: any;

@Component({
  selector: 'app-llamadas-cliente',
  templateUrl: './llamadas-cliente.component.html',
  styleUrl: './llamadas-cliente.component.css'
})
export class LlamadasClienteComponent implements OnInit {

  public id = '';
  public llamada: any = {
    resultado: '',
    fecha: new Date().toISOString().split('T')[0], // Inicializa con la fecha actual
  };
  public time: any;
  public btn_load = false;
  public token = localStorage.getItem('token');

  public llamadas : Array<any> = [];
  public page = 1;
  public pageSize = 5;

  public load_data = true;
  public data = false;



  constructor(
      private _route: ActivatedRoute,
      private _clienteService: ClienteService,
    ) {
      this.initializeDateTime();
    }

  // Método para inicializar fecha y hora
  private initializeDateTime() {
    const now = new Date();
    
    // Inicializa el time para el ngb-timepicker
    this.time = {
      hour: now.getHours(),
      minute: now.getMinutes()
    };

    // Inicializa la fecha actual en el formato requerido por el input type="date"
    this.llamada.fecha = now.toISOString().split('T')[0];
  }

  // Método para resetear el formulario
  private resetForm() {
    this.llamada = {
      resultado: '',
      fecha: new Date().toISOString().split('T')[0], // Mantiene la fecha actual
    };
    this.initializeDateTime(); // Reinicia la hora actual
  }

  ngOnInit(): void {
    this._route.params.subscribe(
      params => {
        this.id = params['id'];
        this.load_data = true;
        this._clienteService.obtener_datos_cliente_admin(this.id, this.token).subscribe(
          response => {
            if (response.data) {
              this.data = true;
              this.load_data = false;
              this.init_data();
            } else {
              this.data = false;
            }
            this.load_data = false;
            
          },
          
        );
        

      }
    );
  }

  init_data() {
    this._clienteService.listar_llamadas_prospeccion_admin(this.id, this.token).subscribe(
      response => {
        
        this.llamadas = response.data;
      }
    );
  }

  registrar() {
    if (this.time && this.time.hour !== undefined && this.time.minute !== undefined) {
      // Formatear la hora para asegurar que siempre tenga dos dígitos
      const hours = this.time.hour.toString().padStart(2, '0');
      const minutes = this.time.minute.toString().padStart(2, '0');
      this.llamada.hora = `${hours}:${minutes}`;
    }

    if (!this.llamada.fecha) {
        $.notify('Ingrese la fecha correctamente', {
            type: 'danger',
            spacing: 10,
            timer: 2000,
            placement: {
                from: 'top',
                align: 'right'
            },
            delay: 1000,
            animate: {
                enter: 'animated' + 'bounce',
                exit: 'animated' + 'bounce'
            }
        });
    } else if (!this.llamada.resultado) {
        $.notify('Seleccione el resultado correctamente', {
            type: 'danger',
            spacing: 10,
            timer: 2000,
            placement: {
                from: 'top',
                align: 'right'
            },
            delay: 1000,
            animate: {
                enter: 'animated' + 'bounce',
                exit: 'animated' + 'bounce'
            }
        });
    } else if (!this.llamada.hora) {
        $.notify('Ingrese la hora correctamente', {
            type: 'danger',
            spacing: 10,
            timer: 2000,
            placement: {
                from: 'top',
                align: 'right'
            },
            delay: 1000,
            animate: {
                enter: 'animated' + 'bounce',
                exit: 'animated' + 'bounce'
            }
        });
    } else {
        this.btn_load = true;
        this.llamada.cliente = this.id;
        this.llamada.asesor = localStorage.getItem('_id');
        this._clienteService.crear_llamada_prospeccion_admin(this.llamada, this.token).subscribe(
            response => {
                // Cierra el modal
                $('#modalLlamada').modal('hide');
                this.btn_load = false;
                this.init_data();
                this.resetForm(); // Usa el nuevo método para resetear el formulario

                // Notificación de éxito
                $.notify('Se registró correctamente la llamada', {
                    type: 'success',
                    spacing: 10,
                    timer: 2000,
                    placement: {
                        from: 'top',
                        align: 'right'
                    },
                    delay: 1000,
                    animate: {
                      enter: 'animated' + 'bounce',
                      exit: 'animated' + 'bounce'
                    }
                });

            },
            error => {
                this.btn_load = false;
                $.notify('Hubo un error al registrar la llamada', {
                    type: 'danger',
                    spacing: 10,
                    timer: 2000,
                    placement: {
                        from: 'top',
                        align: 'right'
                    },
                    delay: 1000,
                    animate: {
                        enter: 'animated' + 'bounce',
                        exit: 'animated' + 'bounce'
                    }
                });
            }
        );
    }
}


}
