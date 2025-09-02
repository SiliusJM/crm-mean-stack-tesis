import { Component, OnInit } from '@angular/core';
import { ColaboradorService } from '../../../services/colaborador.service';
declare var $:any;

@Component({
  selector: 'app-index-colaborador',
  templateUrl: './index-colaborador.component.html',
  styleUrl: './index-colaborador.component.css'
})
export class IndexColaboradorComponent implements OnInit {

  public token = localStorage.getItem('token');
  public colaboradores : Array<any> = [];
  public colaboradores_const : Array<any> = [];

  public filtro = '';
  public page = 1;
  public pageSize = 25;

  public load_estado = false;
  public load_delete = false;

  constructor(
    private _colaboradorService:ColaboradorService
  ) { }

  ngOnInit(): void {
    this.init_data();
  }

  init_data(){
    this._colaboradorService.listar_colaboradores_admin(this.token).subscribe(
      response=>{
        this.colaboradores = response.data;
        this.colaboradores_const = this.colaboradores;
      }
    );
  }

  filtrar(){
    if (this.filtro) {
      var term = new RegExp(this.filtro,'i');
      this.colaboradores = this.colaboradores_const.filter(item=>term.test(item.nombres)||term.test(item.apellidos)||term.test(item.email)||term.test(item.n_doc)||term.test(item._id));
    }else{
      this.colaboradores = this.colaboradores_const;
    }
  }

  set_state(id:any, estado:any){
    this.load_estado = true;
    this._colaboradorService.cambiar_estado_colaborador_admin(id,{estado:estado},this.token).subscribe(
      response=>{
        this.load_estado = false;
        $('#delete-'+id).modal('hide');
        this.init_data();
      }
    );
    
  }

  btn_eliminar(id: any) {
    this.load_delete = true; // Muestra indicador de carga
    this._colaboradorService.eliminar_colaborador_admin(id, this.token).subscribe(
      response => {
        if (response.data) {
          $.notify('Colaborador eliminado correctamente', {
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
          this.init_data(); // Recarga las listas actualizadas
        } else {
          $.notify('Error al eliminar el colaborador', {
            type: 'danger',
            spacing: 10,
            timer: 2000,
            placement: {
              from: 'top',
              align: 'right'
            },
            delay: 1000,
            animate: {
              enter: 'animated ' + 'shake',
              exit: 'animated ' + 'shake'
            }
          });
        }
        this.load_delete = false; // Oculta indicador de carga
      },
      error => {
        console.error(error);
        $.notify('Error del servidor al eliminar el colaborador', {
          type: 'danger',
          spacing: 10,
          timer: 2000,
          placement: {
            from: 'top',
            align: 'right'
          },
          delay: 1000,
          animate: {
            enter: 'animated ' + 'shake',
            exit: 'animated ' + 'shake'
          }
        });
        this.load_delete = false;
      }
    );
  }

}
