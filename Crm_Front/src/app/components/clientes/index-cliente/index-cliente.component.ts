import { Component, OnInit } from '@angular/core';
import { ClienteService } from '../../../services/cliente.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { filter } from 'rxjs';
declare var $:any;

@Component({
  selector: 'app-index-cliente',
  templateUrl: './index-cliente.component.html',
  styleUrl: './index-cliente.component.css'
})
export class IndexClienteComponent implements OnInit{
  
  public token = localStorage.getItem('token');
  public clientes : Array<any> = [];
  public clientes_const : Array<any> = [];

  public filtro = '';
  public page = 1;
  public pageSize = 25;

  public load_estado = false;
  public load_data = false;


  constructor(
    private _clienteService:ClienteService,
    private _router:Router,
    private _route:ActivatedRoute
  ){ }

  ngOnInit(): void {
    // Carga los últimos 10 clientes al iniciar el componente
    if (!this.filtro) {
      this.listarUltimosClientes();
    }
    
    // Mantén la lógica existente para los filtros
    this._route.queryParams.subscribe(
      (params:Params) =>{
        this.filtro = params['filter'];
        if(this.filtro){
          this.filtrar();
        }
      }
    );
  }
  
  // Añade este nuevo método
  listarUltimosClientes() {
    this.load_data = true;
    this._clienteService.listar_clientes_admin('ultimos', this.token).subscribe(
      response => {
        this.clientes = response.data;
        this.load_data = false;
      }
    );
  }

  init_data() {
    if (!this.filtro || this.filtro.trim() === '') {
      // When search is empty, list last 10 clients
      this.listarUltimosClientes();
      this._router.navigate(['/cliente']);
    } else {
      // When there's a search term
      this._router.navigate(['/cliente'], { queryParams: { filter: this.filtro }});
    }
  }
  
  filtrar() {
    this.load_data = true;
    if (!this.filtro || this.filtro.trim() === '') {
      // When filter is empty, list last 10 clients
      this.listarUltimosClientes();
    } else {
      // When there's a filter term
      this._clienteService.listar_clientes_admin(this.filtro, this.token).subscribe(
        response => {
          this.clientes = response.data;
          this.load_data = false;
        }
      );
    }
  }
  set_state(id: any, seguimiento: any) {
    this.load_estado = true;
    this._clienteService.cambiar_estado_cliente_admin(id, { seguimiento: seguimiento }, this.token).subscribe(
      response => {
        this.load_estado = false;
        $('#delete-' + id).modal('hide');
        this.init_data();

        // Notificación de éxito
        $.notify('Se cambió el estado del seguimiento correctamente', {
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
      },
      error => {
        this.load_estado = false;
        // Notificación de error
        $.notify('Hubo un error al cambiar el estado', {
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
    );
  }
}
