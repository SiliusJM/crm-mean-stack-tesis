import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ClienteService } from '../../../../../services/cliente.service';
import { ColaboradorService } from '../../../../../services/colaborador.service';
declare var $: any;

@Component({
  selector: 'app-tareas-cliente',
  templateUrl: './tareas-cliente.component.html',
  styleUrl: './tareas-cliente.component.css'
})
export class TareasClienteComponent implements OnInit {

  public id = '';
  public load_data = true;
  public data = false;
  public time: any;
  public token = localStorage.getItem('token');
  public tarea: any = {
    asesor: '',
    tipo: '',
    prioridad: '',
    fecha: new Date().toISOString().split('T')[0],
  };

  public page = 1;
  public pageSize = 5;
  public btn_marcar = false;

  public asesores: Array<any> = [];
  public tareas: Array<any> = [];


  public btn_crear = false;


  constructor(
    private _route: ActivatedRoute,
    private _clienteService: ClienteService,
    private _colaboradorService: ColaboradorService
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
    this.tarea.fecha = now.toISOString().split('T')[0];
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
              this.init_asesores();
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

  init_asesores() {
    this._colaboradorService.listar_asesores_admin(this.token).subscribe(
      response => {
        this.asesores = response.data;
      }
    );
  }

  init_data() {
    this._clienteService.listar_tareas_prospeccion_admin(this.id, this.token).subscribe(
      response => {
         
        this.tareas = response.data;
      }
    );
  }

  registrar() {
    if (this.time && this.time.hour !== undefined && this.time.minute !== undefined) {
      // Formatear la hora para asegurar que siempre tenga dos dígitos
      const hours = this.time.hour.toString().padStart(2, '0');
      const minutes = this.time.minute.toString().padStart(2, '0');
      this.tarea.hora = `${hours}:${minutes}`;
    }
    if (!this.tarea.asesor) {
      $.notify('Seleccione el asesor', {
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
    } else if (!this.tarea.tarea) {
      $.notify('Ingrese la tarea', {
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
    } else if (!this.tarea.fecha) {
      $.notify('Seleccione la fecha', {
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
    } else if (!this.tarea.hora) {
      $.notify('Seleccione la hora', {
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
    } else if (!this.tarea.tipo) {
      $.notify('Seleccione el tipo de la tarea', {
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
    } else if (!this.tarea.prioridad) {
      $.notify('Seleccione la prioridad de la tarea', {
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
      this.btn_crear = true;
      this.tarea.cliente = this.id;

      this._clienteService.crear_tarea_prospeccion_admin(this.tarea, this.token).subscribe(
        response => {
          // Cierra el modal
          $('#modalTarea').modal('hide');
          this.btn_crear = false;
          this.init_data();
          this.resetForm(); // Usa el nuevo método para resetear el formulario

          // Notificación de éxito
          $.notify('Se registró la tarea', {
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
          this.btn_crear = false;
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

  // Método para resetear el formulario
  private resetForm() {
    this.tarea = {
      asesor: '',
      tipo: '',
      prioridad: '',
      fecha: new Date().toISOString().split('T')[0], // Mantiene la fecha actual
    };
    this.initializeDateTime(); // Reinicia la hora actual
  }

  marcar(id: any) {
    this.btn_marcar = true;
    this._clienteService.marcar_tarea_prospeccion_admin(id, this.token).subscribe(
      response => {
        this.btn_marcar = false;
        $('#modalHecho-'+id).modal('hide');
        this.init_data();
        $.notify('Se marco la tarea como realizado', {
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
      }
    );
  }

}
