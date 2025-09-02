import { Component, OnInit } from '@angular/core';
import { EmailService } from '../../../../services/email.service';
declare var $:any;
@Component({
  selector: 'app-listas-contactos',
  templateUrl: './listas-contactos.component.html',
  styleUrl: './listas-contactos.component.css'
})
export class ListasContactosComponent implements OnInit{
  
  public token = localStorage.getItem('token');
  public listas : Array<any> = [];
  public load_data = true;
  public name_list = '';
  public str_import = '';
  public str_idlist = '';
  public btn_load = false;
  public btn_load_import = false;
  public contactos : Array<any> = [];
  public load_contactos = true;
  public load_delete = false;
  public page = 1;
  public pageSize = 25;

  constructor(
    private _emailService : EmailService
  ){}
  
  ngOnInit(): void {
    this.init_data();
  }

  init_data(){
    this.load_data = true;
    this._emailService.obtener_listas_contactos(this.token).subscribe(
      response => {
        console.log(response);
        this.listas = response.data.lists;
        console.log(this.listas);
        this.load_data = false;
      }

    )
  }

  crear_lista(){
    this.btn_load = true;
    this._emailService.registrar_lista_contacto({titulo:this.name_list}, this.token).subscribe(
      response => {
        $('#createList').modal('hide');
        this.init_data();

        this.btn_load = false;
      }
    )  
  }
  openImport(id:any){
    this.str_idlist = id;
    console.log(this.str_idlist);

  }

  obtenerContactos(id:any){
    this.load_contactos = true;
    this._emailService.obtener_contacto_lista(id,this.token).subscribe(
      response => {
        
        this.contactos = response.data.contacts;
        this.load_contactos = false;
      }
    )


  }

  importar_contactos(){
    let data = {
      str_import: this.str_import,
      idlist: this.str_idlist,

    }
    this.btn_load_import = true;
    this._emailService.importar_contactos(data,this.token).subscribe(
      response => {
        $('#contactsImport').modal('hide');
        this.init_data();
        $.notify('Se importaron los contactos', {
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
        this.btn_load_import = false;

      }
    );
  }

  btn_eliminar(id: any) {
    this.load_delete = true; // Muestra indicador de carga
    this._emailService.eliminar_lista_contact(id, this.token).subscribe(
      response => {
        if (response.data) {
          $.notify('Lista eliminada correctamente', {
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
          $.notify('Error al eliminar la lista', {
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
        $.notify('Error del servidor al eliminar la lista', {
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
