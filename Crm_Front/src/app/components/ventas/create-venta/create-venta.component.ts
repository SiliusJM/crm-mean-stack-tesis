import { Component } from '@angular/core';
import { ClienteService } from '../../../services/cliente.service';
import { ServiciosService } from '../../../services/servicios.service';
import { GLOBAL } from '../../../services/global';
import { VentaService } from '../../../services/venta.service';
import { ActivatedRoute, Router } from '@angular/router';
declare var $:any;

@Component({
  selector: 'app-create-venta',
  templateUrl: './create-venta.component.html',
  styleUrl: './create-venta.component.css'
})
export class CreateVentaComponent {

  public token = localStorage.getItem('token');
  public filtro_cliente = '';
  public clientes:Array<any> = [];
  public load_clientes = false;

  public venta:any={
    origen: 'Interno',
  };
  public detalles : Array<any> = [];
  public monto = 0;
  public descuento = 0;

  public servicios:Array<any>=[];
  public filtro_servicio = '';
  public selectedOption: string = '1'; // Valor inicial en "De Contado"
  public selectedCuota: string = '1';  // Valor inicial del select
  public isContado: boolean = true;    // Estado del select (bloqueado al inicio)
  public cuotasDisponibles: number[] = [1]; // Solo la opción "1" al inicio
  public load_servicios = false;
  public url = GLOBAL.url;

  public detalle_subtotal = 0;
  public detalle_descuento = 0;
  public detalle_total = 0;

  public descuento_tipo = '';
  public descuento_valor = 0;

  public detalle : any = {
    estado: 'En Proceso',
  };

  public btn_load = false;
  public btn_close = false;
  public user:any={};

  constructor(
    private _clienteService: ClienteService,
    private _servicioService: ServiciosService,
    private _ventaService: VentaService,
    private _router: Router
    
  ) { 
    let str_user:any = localStorage.getItem('user');
    this.user = JSON.parse(str_user);
  }

  ngOnInit(): void {
    setTimeout(() => {
      $('.selectpicker').selectpicker();
    },150);
  }

  init_clientes() {
    this.load_clientes = true;
    this._clienteService.listar_clientes_modal_admin(this.filtro_cliente, this.token).subscribe(
      response => {
        console.log(response);
        this.clientes = response.data;
        this.load_clientes = false;
      }
    );
  }

  filtrar_cliente(){
    this.init_clientes();
  }

  seleccionar_cliente(item:any){
    this.venta.cliente = item._id;
    $('#inp_cliente').val(item.fullnames);
    $('#modalCliente').modal('hide');
  }

  init_servicios(){
    this.load_servicios = true;
    this._servicioService.listar_servicios_admin(this.token).subscribe(
      response=>{
        
        this.servicios = response.data;
        this.load_servicios = false;
      }
    );
  }

  filtrar_servicio(){
    let term = new RegExp(this.filtro_servicio,'i');
    this.servicios = this.servicios.filter(item=>term.test(item.titulo));
  }

  seleccionar_servicio(item:any){
    this.detalle_subtotal = item.precio;
    this.detalle_total = this.detalle_subtotal;
    this.detalle.servicio = item._id;
    this.detalle.titulo_servicio = item.titulo;
    $('#inp_servicio').val(item.titulo);
    $('#modalServicio').modal('hide');
  }

  // Método cuando se elige "De Contado"
  setContado() {
    this.isContado = true;      // Bloquea el select
    this.selectedCuota = '1';   // Fija el valor en "1"
    this.cuotasDisponibles = [1]; // Solo permite "1"
  }

   // Método cuando se elige "Diferido"
   setDiferido() {
    this.isContado = false;     // Habilita el select
    this.selectedCuota = '2';   // Valor por defecto en "2"
    this.cuotasDisponibles = [2, 3, 4, 5, 6]; // Opciones permitidas
  }


  aplicar_descuento(){
    if(this.descuento_tipo == 'Precio fijo'){
      if (this.descuento_valor < this.detalle_subtotal) {
        this.detalle_descuento = this.descuento_valor;
        this.detalle_total = this.detalle_subtotal - this.detalle_descuento;

        this.detalle.descuento_tipo = this.descuento_tipo;
        this.detalle.descuento_valor = this.descuento_valor;
      }else{
        $.notify('El descuento debe ser menor al subtotal.', {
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
    }else{
      if (this.descuento_valor <= 100) {
        let total_descuento = (this.detalle_subtotal * this.descuento_valor) / 100;
        this.detalle_descuento = total_descuento;
        this.detalle_total = this.detalle_subtotal - this.detalle_descuento;
        this.detalle.descuento_tipo = this.descuento_tipo;
        this.detalle.descuento_valor = total_descuento;
        
      }else{
        $.notify('El porcentaje debe ser menor a 100.', {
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
    
  }

  agregar_detalle(){
    this.detalle.precio = this.detalle_total;

    if (!this.detalle.servicio) {
      $.notify('Seleccione algún servicio.', {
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
      this.detalles.push(this.detalle);
      this.monto = this.monto + this.detalle.precio;
      if (this.detalle.descuento_valor) {
        this.descuento = this.descuento + this.detalle.descuento_valor;
        
      }
      this.reset_detalle();
    }

    
  }

  reset_detalle(){
    this.detalle = {
      estado: 'En Proceso',
    };

    this.descuento_tipo = '';
    this.descuento_valor = 0;
    $('#inp_servicio').val('');

    this.detalle_subtotal = 0;
    this.detalle_descuento = 0;
    this.detalle_total = 0;
  }

  generar_venta(){
    this.venta.monto = this.monto;
    this.venta.descuento = this.descuento;
    this.venta.cuota = this.selectedCuota;
    if (!this.venta.cliente) {
      $.notify('Seleccione un cliente.', {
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
    }else if (this.detalles.length == 0) {
      $.notify('Agregue al menos un servicio.', {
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
      this.venta.detalles = this.detalles;
      this.btn_load = true;
      this._ventaService.generar_venta_admin(this.venta, this.token).subscribe(
        response=>{
          $.notify('La venta fue generada.', {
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
          this.btn_load = false;
          this._router.navigate(['/ventas']);
        }
    
      );
    }
    
    
  }

  eliminar_detalle(idx:any,item:any){
    this.monto = this.monto - item.precio;
    if (item.descuento_valor) {
      this.descuento = this.descuento - item.descuento_valor;
    }
    this.detalles.splice(idx,1);
  } 

  cerrarModal() {
    // Cambia el valor de btn_close a true para ocultar el botón
    this.btn_close = true;

    // Redirige a la ruta /ventas
    this._router.navigate(['/ventas']);
  }

}
