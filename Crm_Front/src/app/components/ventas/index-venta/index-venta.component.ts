import { Component, OnInit } from '@angular/core';
import { VentaService } from '../../../services/venta.service';
import { ColaboradorService } from '../../../services/colaborador.service';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { ClienteService } from '../../../services/cliente.service';
declare var $:any; 

@Component({
  selector: 'app-index-venta',
  templateUrl: './index-venta.component.html',
  styleUrl: './index-venta.component.css'
})
export class IndexVentaComponent implements OnInit {
  
  public token = localStorage.getItem('token');
  public ventas : Array<any> = [];
  public ventas_const : Array<any> = [];
  public asesores : Array<any> = [];
  public detalles : Array<any> = [];
  public load_data = false;

  public page = 1;
  public pageSize = 25;

  public inicio = '';
  public hasta = '';
  public asesor = 'Todos';

  public btn_mail = false;
  public load_cancel = false;

  public user:any={};

  /////////////////////////////////
  public tipo_filtro = '';
  public interruptor_form = 'input';
  public filtro_valor = '';

  public comentarios:Array<any> = [];
  public load_comentarios=false;

  constructor(
    private _ventaService: VentaService,
    private _colaboradorService: ColaboradorService,
    private _router: Router,
    private _route:ActivatedRoute,
    private _clienteService: ClienteService
  ) { 
    let user_lc : any = localStorage.getItem('user');
    this.user = JSON.parse(user_lc);
  }
  
  ngOnInit(): void {
    setTimeout(()=>{
      $('.selectpicker').selectpicker('refresh');
    },150);
    this.init_asesores();
    this._route.queryParams.subscribe((params:Params)=>{
      console.log(params);
      this.inicio = params['inicio'];
      this.hasta = params['hasta'];
      this.asesor = params['asesor'];
      if (this.inicio && this.hasta && this.asesor) {
        this.init_ventas_fecha();
      }else{
        this.asesor = 'Todos';
        this.init_ventas_este_mes();
      }
    });

    
  }

  init_obtener_detalle(id:any){
    this._ventaService.obtener_venta_admin(id, this.token).subscribe(
      response => {
        const venta = this.ventas.find(v => v._id === id);
        if (venta) {
          venta.venta_detalle = response.detalles;
        }
      }
    );
  }

  init_ventas_hoy(){
    this.load_data = true;
    this._ventaService.obtener_ventas_hoy(this.token).subscribe(
      response=>{
        
        this.ventas = response.data;
        this.ventas_const = this.ventas
        this.load_data = false;

      },
      
    );
  }

  init_ventas_este_mes(){
    this.load_data = true;
    this._ventaService.obtener_ventas_este_mes(this.token).subscribe(
      response=>{
        
        this.ventas = response.data;
        this.ventas_const = this.ventas
        this.load_data = false;

      },
      
    );
  }

  init_ventas_fecha(){
    this.load_data = true;
    this._ventaService.obtener_ventas_fechas(this.inicio, this.hasta, this.asesor, this.token).subscribe(
      response=>{
        this.ventas = response.data;
        this.ventas_const = this.ventas
        this.load_data = false;
      },
      
    );
  }

  filtrar(){
     if (!this.inicio) {
      $.notify('Ingrese la fecha de inicio.', {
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
     }else if (!this.hasta) {
      $.notify('Ingrese la fecha de fin.', {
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
     }else if (!this.asesor) {
      $.notify('Seleccione el asesor.', {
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
        this._router.navigate(['ventas'],{queryParams:{inicio:this.inicio, hasta:this.hasta, asesor:this.asesor}});
     }
  }

  init_asesores(){
    this._colaboradorService.listar_colaboradores_admin(this.token).subscribe(
      response=>{
        this.asesores = response.data;
        setTimeout(()=>{
          $('.selectpicker').selectpicker('refresh');
        },150);
      }   
    );
  }

  enviar_orden(id:any){
    this._ventaService.send_invoice(id, this.token).subscribe(
      response=>{
        $.notify('Se reenvió la orden de compra.', {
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
        $('#resendmail-'+id).modal('hide');
      }
    );
  }

  cancelar_venta(id:any){
    this.load_cancel = true;
    this._ventaService.cancelar_venta_admin(id,this.token).subscribe(
      response=>{
        if (response.data != undefined) {
          $.notify('Se canceló la venta correctamente.', {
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
          this.load_cancel = false;
          $('#delete-'+id).modal('hide');
          
          if (this.inicio && this.hasta && this.asesor) {
            this.init_ventas_fecha();
          }else{
            this.asesor = 'Todos';
            this.init_ventas_hoy();
          }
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
          this.load_cancel = false;
          $('#delete-'+id).modal('hide');
        }
      }
    );
  }

  obtener_tipo_filtro(){
    if (this.tipo_filtro == 'canal') {
      this.interruptor_form = 'select1';
    }else if (this.tipo_filtro == 'estado') {
      this.interruptor_form = 'select2';
    }else{
      this.interruptor_form = 'input';
    }
  }

  buscador_avanzado(){
    if (this.tipo_filtro) {
      if (this.tipo_filtro == 'codigo') {
        let term = new RegExp(this.filtro_valor,'i');
        this.ventas = this.ventas_const.filter(item=>term.test(item._id));
      }else if(this.tipo_filtro == 'nombres'){
        let term = new RegExp(this.filtro_valor,'i');
        this.ventas = this.ventas_const.filter(item=>term.test(item.cliente.nombres)||term.test(item.cliente.apellidos)||term.test(item.cliente._id))
      }else if(this.tipo_filtro == 'canal'){
        let term = new RegExp(this.filtro_valor,'i');
        this.ventas = this.ventas_const.filter(item=>term.test(item.cliente.canal))
      }else if(this.tipo_filtro == 'estado'){
        let term = new RegExp(this.filtro_valor,'i');
        this.ventas = this.ventas_const.filter(item=>term.test(item.estado))
      }
    }else{
      $.notify('Seleccione el tipo de filtro', {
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

  generar_token(venta:any,cliente:any){
    this._clienteService.generar_token_encuesta_admin(venta,cliente,this.token).subscribe(
      response=>{
        console.log(response);
        this._router.navigate(['/encuesta-satisfaccion', response.token]);
      }
    ); 
  }

  restablecer_const(){
    this.ventas = this.ventas_const;
    this.tipo_filtro = '';
    this.filtro_valor = '';
    this.interruptor_form = 'input';
  }

  init_comentarios(id:any){
    this.load_comentarios = true;
    this._ventaService.obtener_comentarios_venta_admin(id,this.token).subscribe(
      response=>{
        console.log(response);
        this.comentarios = response.data;
        this.load_comentarios = false;
      }
    );
  }

}
