import { Component, OnInit } from '@angular/core';
import { TestService } from '../../services/test.service';
import { KpiService } from '../../services/kpi.service';
declare var ApexCharts: any;
declare var $: any;

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {

  public token = localStorage.getItem('token');
  
    constructor(
      private _kpiservice:KpiService
    ) { }
  
    ngOnInit() {
      this.init_chart_1();
      this.init_chart_2();
      this.init_chart_3();
      this.init_chart_4();
    }
  
    init_chart_1(){
      this._kpiservice.kpi_ventas_mensuales(this.token).subscribe(
        response=>{
          
          const apexChart = "#chart_1";
          var options = {
            series: [{
                name: "Ventas",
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

    init_chart_2(){
      this._kpiservice.kpi_prospectos_mensuales(this.token).subscribe(
        response=>{
          
          const apexChart = "#chart_2";
          var options = {
            series: [{
              name: "Prospectos",
              data: response.data
            }],
            chart: {
                height: 350,
                type: "bar",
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

    init_chart_3() {
      const primary = '#6993FF';
      const success = '#47bd9a';
      const info = '#38b3f9';
      const warning = '#f4b30d';
      const danger = '#f44d50';
    
      this._kpiservice.kpi_servicios(this.token).subscribe(
        response => {
          
          const apexChart = "#chart_3";
    
          // Convertir los datos en el formato adecuado para el gráfico de tipo pie
          const series = Object.values(response.data);
          const labels = Object.keys(response.data);
    
          var options = {
            series: series,
            chart: {
              width: 380,
              type: 'pie',
            },
            labels: labels,
            responsive: [{
              breakpoint: 480,
              options: {
                chart: {
                  width: 200
                },
                legend: {
                  position: 'bottom'
                }
              }
            }],
            colors: [primary, success, warning, danger, info]
          };
    
          var chart = new ApexCharts(document.querySelector(apexChart), options);
          chart.render();
        }
      );
    }

    init_chart_4() {
      const primary = '#6993FF';
      const success = '#47bd9a';
      const info = '#38b3f9';
      const warning = '#f4b30d';
      const danger = '#f44d50';
  
      this._kpiservice.kpi_asesores(this.token).subscribe(
        response => {
          
          const apexChart = "#chart_4";
  
          // Convertir los datos en el formato adecuado para el gráfico de tipo pie
          const series = Object.values(response.data);
          const labels = Object.keys(response.data);
  
          var options = {
            series: series,
            chart: {
              width: 380,
              type: 'pie',
            },
            labels: labels,
            responsive: [{
              breakpoint: 480,
              options: {
                chart: {
                  width: 200
                },
                legend: {
                  position: 'bottom'
                }
              }
            }],
            colors: [primary, success, warning, danger, info]
          };
  
          var chart = new ApexCharts(document.querySelector(apexChart), options);
          chart.render();
        }
      );
    }

    

}
