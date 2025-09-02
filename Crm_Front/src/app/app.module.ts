import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { FormsModule } from "@angular/forms";
import { HttpClientModule } from "@angular/common/http";
import { NgbPaginationModule, NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgxTinymceModule } from 'ngx-tinymce';
import { EasyImageDrawing } from "ngx-easy-image-drawing";
import { MatSliderModule } from '@angular/material/slider';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { routing } from "./app.routing";
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { FooterComponent } from './components/footer/footer.component';
import { LoginComponent } from './components/login/login.component';
import { TopComponent } from './components/top/top.component';
import { IndexColaboradorComponent } from './components/colaborador/index-colaborador/index-colaborador.component';
import { CreateColaboradorComponent } from './components/colaborador/create-colaborador/create-colaborador.component';
import { EditColaboradorComponent } from './components/colaborador/edit-colaborador/edit-colaborador.component';
import { NotFoundComponent } from './components/not-found/not-found.component';
import { IndexClienteComponent } from './components/clientes/index-cliente/index-cliente.component';
import { CreateClienteComponent } from './components/clientes/create-cliente/create-cliente.component';
import { EditClienteComponent } from './components/clientes/edit-cliente/edit-cliente.component';
import { IndexServiciosComponent } from './components/servicios/index-servicios/index-servicios.component';
import { CreateServiciosComponent } from './components/servicios/create-servicios/create-servicios.component';
import { EditServiciosComponent } from './components/servicios/edit-servicios/edit-servicios.component';
import { IndexVentaComponent } from './components/ventas/index-venta/index-venta.component';
import { CreateVentaComponent } from './components/ventas/create-venta/create-venta.component';
import { DashboardClienteComponent } from './components/clientes/buyer/dashboard-cliente/dashboard-cliente.component';
import { ProspeccionClienteComponent } from './components/clientes/buyer/prospeccion-cliente/prospeccion-cliente.component';
import { AsideClienteComponent } from './components/clientes/buyer/aside-cliente/aside-cliente.component';
import { InteresesClienteComponent } from './components/clientes/buyer/prospeccion/intereses-cliente/intereses-cliente.component';
import { TareasClienteComponent } from './components/clientes/buyer/prospeccion/tareas-cliente/tareas-cliente.component';
import { LlamadasClienteComponent } from './components/clientes/buyer/prospeccion/llamadas-cliente/llamadas-cliente.component';
import { CorreosClienteComponent } from './components/clientes/buyer/prospeccion/correos-cliente/correos-cliente.component';
import { DetallesVentaComponent } from './components/ventas/detalles-venta/detalles-venta.component';
import { ContratoVentaComponent } from './components/ventas/contrato-venta/contrato-venta.component';
import { ListasContactosComponent } from './components/marketing/emails/listas-contactos/listas-contactos.component';
import { PagoVentaComponent } from './components/ventas/pago-venta/pago-venta.component';
import { FzillPipe } from './pipes/fzill.pipe';
import { EmailCampaignsComponent } from './components/marketing/emails/email-campaigns/email-campaigns.component';
import { SatisfaccionEncuestaComponent } from './components/encuestas/satisfaccion-encuesta/satisfaccion-encuesta.component';
import { VerEncuestaVentaComponent } from './components/ventas/ver-encuesta-venta/ver-encuesta-venta.component';
import { KpiMensualComponent } from './components/rendimiento/kpi-mensual/kpi-mensual.component';
import { EditUserComponent } from './components/user/edit-user/edit-user.component';
import { SubirArchivosComponent } from './components/archivos/subir-archivos/subir-archivos.component';


@NgModule({
  declarations: [
    AppComponent,
    DashboardComponent,
    SidebarComponent,
    FooterComponent,
    LoginComponent,
    TopComponent,
    IndexColaboradorComponent,
    CreateColaboradorComponent,
    EditColaboradorComponent,
    NotFoundComponent,
    IndexClienteComponent,
    CreateClienteComponent,
    EditClienteComponent,
    IndexServiciosComponent,
    CreateServiciosComponent,
    EditServiciosComponent,
    IndexVentaComponent,
    CreateVentaComponent,
    DashboardClienteComponent,
    ProspeccionClienteComponent,
    AsideClienteComponent,
    InteresesClienteComponent,
    TareasClienteComponent,
    LlamadasClienteComponent,
    CorreosClienteComponent,
    DetallesVentaComponent,
    ContratoVentaComponent,
    ListasContactosComponent,
    PagoVentaComponent,
    FzillPipe,
    EmailCampaignsComponent,
    SatisfaccionEncuestaComponent,
    VerEncuestaVentaComponent,
    KpiMensualComponent,
    EditUserComponent,
    SubirArchivosComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    routing,
    FormsModule,
    HttpClientModule,
    NgbPaginationModule,
    NgbModule,
    NgxTinymceModule.forRoot({
        baseURL: '../../../assets/tinymce/',
      }),
    EasyImageDrawing,
    MatSliderModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
