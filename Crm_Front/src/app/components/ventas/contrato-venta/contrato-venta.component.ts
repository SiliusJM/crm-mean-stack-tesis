import { Component, OnInit } from '@angular/core';
import { VentaService } from '../../../services/venta.service';
import { ActivatedRoute } from '@angular/router';
declare var $:any;

@Component({
  selector: 'app-contrato-venta',
  templateUrl: './contrato-venta.component.html',
  styleUrl: './contrato-venta.component.css'
})
export class ContratoVentaComponent implements OnInit {
  public id = '';
  public token = localStorage.getItem('token');
  public load_data = true;
  public data = false;
  public matricula: any;
  uploadImageFilePreview: any = null;
  savedImage: any = null;
  canvasHeight = 300;
  canvasWidth = 600;

  public venta : any = {};

  constructor(
      private _ventaService: VentaService,
      private _route: ActivatedRoute,
    ) { }

    ngOnInit(): void {
      this._route.params.subscribe(params => {
        this.id = params['id'];
        this._ventaService.obtener_venta_admin(this.id,this.token).subscribe(
          response => {
            console.log(response);
            if (response.data == undefined) {
              this.data = false;
            }else{
              this.data = true;
              this.venta = response.data;
            }
            this.load_data = false;
          }
        );
        }
      );
    }

    handleSavedImage(event: any) {
      this.savedImage = event;
      // reset the image preview
      this.uploadImageFilePreview = null;
      var reader = new FileReader();
      reader.readAsDataURL(event);
      reader.onloadend = ()=>{
        var img = reader.result;
        console.log(img);
        $('#firma_img').val(img);
        let firma = $('#firma_img').val();
        this._ventaService.firmar_venta_admin(this.id,{firma:firma},this.token).subscribe(
          response=>{
            $.notify('Se firmó correctamente el contrato.', {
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
            window.location.reload();
          }
        );
      }
      console.log(event);
      
    }
}
