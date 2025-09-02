import { Component, OnInit } from '@angular/core';
import { VentaService } from '../../../services/venta.service';
import { ActivatedRoute } from '@angular/router';
import { GLOBAL } from '../../../services/global';

@Component({
  selector: 'app-detalles-venta',
  templateUrl: './detalles-venta.component.html',
  styleUrl: './detalles-venta.component.css'
})
export class DetallesVentaComponent implements OnInit {

  public id = '';
  public token = localStorage.getItem('token');
  public load_data = true;
  public data = false;
  public url = GLOBAL.url;

  public venta : any = {};
  public detalles : Array<any> = [];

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
            this.detalles = response.detalles;
          }
          this.load_data = false;
        }
      );
      }
    );
  }

}
