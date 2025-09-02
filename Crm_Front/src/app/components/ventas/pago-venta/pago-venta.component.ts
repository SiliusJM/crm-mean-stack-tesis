import { Component, OnInit } from '@angular/core';
import { GLOBAL } from '../../../services/global';
import { ActivatedRoute } from '@angular/router';
import { PagoService } from '../../../services/pago.service';
import { VentaService } from '../../../services/venta.service';
declare var $:any;
declare var printJS:any;

@Component({
  selector: 'app-pago-venta',
  templateUrl: './pago-venta.component.html',
  styleUrl: './pago-venta.component.css'
})
export class PagoVentaComponent implements OnInit {

  public id = '';
  public token = localStorage.getItem('token');
  public load_data = true;
  public load_pago = true;
  public data = false;
  public url = GLOBAL.url;
  
  public venta : any = {};
  public detalles : Array<any> = [];
  public pagos : Array<any> = [];

  public pago:any = {};
  public destino_pago = '';
  public load_btn = false;

  public total_payment = 0;

  constructor(
    private _route: ActivatedRoute,
    private _pagoService: PagoService,
    private _ventaService: VentaService
  ) {}

  ngOnInit(): void {
    this._route.params.subscribe(params => {
      this.id = params['id'];
      this._ventaService.obtener_venta_admin(this.id,this.token).subscribe(
        response => {
          
          if (response.data == undefined) {
            this.data = false;
          }else{
            this.data = true;
            this.venta = response.data;
            this.detalles = response.detalles;
            this.init_pagos();
          }
          this.load_data = false;
        }
      );
      }
    );
  }

  init_pagos(){
    this.load_pago = true;
    this._pagoService.obtener_venta_pagos_admin(this.id,this.token).subscribe(
      response=>{
        this.pagos = response.data;
        for (var item of this.pagos) {
          this.total_payment = this.total_payment + item.monto
          
        }
        this.load_pago = false;
      }
    );
  }

  select_metodo(item:any){
    $('#dropdownMetodo').text(item);
    this.pago.metodo = item;
  }

  select_banco(item:any){
    $('#dropdownBanco').text(item);
    this.pago.banco = item;
  }

  generar_pago(){
    this.pago.cliente = this.venta.cliente._id;
    this.pago.venta = this.id;
    this.pago.tipo = 'Servicio';
    this.pago.origen = 'Interno';
    this.pago.destino_pago = this.destino_pago;
    if (!this.destino_pago) {
      $.notify('Seleccione un servicio.', {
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
    }else if (!this.pago.metodo) {
      $.notify('Seleccione el metodo de pago.', {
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
    }else if (!this.pago.banco) {
      $.notify('Seleccione el banco.', {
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
    }else if (!this.pago.fecha) {
      $.notify('Seleccione la fecha.', {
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
    }else if (!this.pago.transaccion) {
      $.notify('Ingrese el codigo de la transacción.', {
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
    }else if (!this.pago.monto) {
      $.notify('Ingrese el monto del pago.', {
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
      console.log(this.pago);
      this.load_btn = true;
      this._pagoService.crear_pago_admin(this.pago, this.token).subscribe(
        response=>{
          console.log(response);
          this.load_btn = false;
          $('#modalPago').modal('hide');
          $.notify('Se registró el pago correctamente.', {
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
          this.init_pagos();
        }
      );
    }
    
  }

  imprimir_ticket(id:any){
    printJS({
      printable: 'contdiv-'+id,
      type: 'html',
      
     })
    
  }

}
