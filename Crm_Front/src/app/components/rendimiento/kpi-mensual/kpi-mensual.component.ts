import { Component, OnInit } from '@angular/core';
import { KpiService } from '../../../services/kpi.service';
declare var ApexCharts: any;

@Component({
  selector: 'app-kpi-mensual',
  templateUrl: './kpi-mensual.component.html',
  styleUrl: './kpi-mensual.component.css'
})
export class KpiMensualComponent implements OnInit {

  public token = localStorage.getItem('token');

  constructor(
    private _kpiservice:KpiService
  ) { }

  ngOnInit() {
    this.init_chart_1();
  }

  init_chart_1(){
    this._kpiservice.obtener_kpi_mensuales(this.token).subscribe(
      response=>{
        console.log(response);
        const apexChart = "#chart_1";
        var options = {
          series: [{
              name: "Total",
            data: response.data
          }],
          chart: {
              height: 350,
              type: "line",
              zoom: {
                  enabled: false
              }
          },
          dataLabels: {
              enabled: false
          },
          stroke: {
              curve: 'straight'
          },
          grid: {
              row : {
              colors: ['#f3f3f3', 'transparent'], // takes an array which will be repeated on columns
              opacity: 0.5
            }
          },
          xaxis: {
              categories: ['Ene', 'Feb', 'Mar', 'Abr', 'May','Jun', 'Jul', 'Ago','Sep','Oct','Nov','Dic']
          },
          colors: ['#6993FF']
        }
        /* var chart = new ApexCharts(document.querySelector(apexChart).options); */
        var chart = new ApexCharts(document.querySelector(apexChart), options);
        chart.render();
      },
    );
    
  }

}
