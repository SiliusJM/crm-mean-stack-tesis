import { Component, OnInit } from '@angular/core';
import { EmailService } from '../../../../services/email.service';
declare var $:any;

@Component({
  selector: 'app-email-campaigns',
  templateUrl: './email-campaigns.component.html',
  styleUrl: './email-campaigns.component.css'
})
export class EmailCampaignsComponent implements OnInit{

  public token = localStorage.getItem('token');
  public campaigns : Array<any> = [];
  public listas : Array<any> = [];
  public load_data = true;
  public load_send = false;
  public load_delete = false;
  public page = 1;
  public pageSize = 25;

  public email : any ={
    listid:''
  };

  public searchQuery: string = '';

  constructor(
    private _emailService:EmailService
  ){ }


  ngOnInit(): void {
    this.init_data();
    this.init_listas();
  }

  init_data() {
    this.load_data = true;
    this._emailService.obtener_camapigns(this.token).subscribe(
      (response) => {
        console.log(response);
        this.campaigns = response.data.campaigns;
        this.load_data = false;
      }
    );
  }

  init_listas() {
    this.load_data = true;
    this._emailService.obtener_listas_contactos(this.token).subscribe(
      (response) => {
        this.listas = response.data.lists;
        this.load_data = false;
      }
    );
  }

  // Función de búsqueda
  buscarCampaigns() {
    if (this.searchQuery.trim() === '') {
      // Si el campo de búsqueda está vacío, mostramos todas las campañas
      this.init_data();
    } else {
      // Filtramos las campañas basándonos en el texto de búsqueda
      this.campaigns = this.campaigns.filter((campaña) =>
        campaña.name.toLowerCase().includes(this.searchQuery.toLowerCase())
      );
    }
  }

  crear(){
    this._emailService.crear_camapigns(this.email,this.token).subscribe(
      response=>{
        this.email ={
          listid:''
        };
        $('#createEmail').modal('hide');
        $.notify('Se creo la comapaña', {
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
        
        this.init_data();

      }
    );
  }

  send(id:any){

    this.load_send = true;
    this._emailService.send_email_campaigns({id:id},this.token).subscribe(
      response => {
        $('#send-'+id).modal('hide');
        this.init_data();
        $.notify('Se envio la compaña', {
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
        this.load_send = false;

      }
    );

  }

  btn_eliminar(id: any) {
    this.load_delete = true; // Muestra indicador de carga
    this._emailService.eliminar_campaign(id, this.token).subscribe(
      response => {
        if (response.data) {
          $.notify('Campaña eliminada correctamente', {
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
          $.notify('Error al eliminar la campaña', {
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
        $.notify('Error del servidor al eliminar la campaña;', {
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
