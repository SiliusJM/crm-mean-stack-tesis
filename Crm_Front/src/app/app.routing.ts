import { Routes, RouterModule } from "@angular/router";
import { ModuleWithProviders } from "@angular/core";
import { DashboardComponent } from "./components/dashboard/dashboard.component";
import { LoginComponent } from "./components/login/login.component";
import { IndexColaboradorComponent } from "./components/colaborador/index-colaborador/index-colaborador.component";
import { CreateColaboradorComponent } from "./components/colaborador/create-colaborador/create-colaborador.component";
import { EditColaboradorComponent } from "./components/colaborador/edit-colaborador/edit-colaborador.component";
import { IndexClienteComponent } from "./components/clientes/index-cliente/index-cliente.component";
import { CreateClienteComponent } from "./components/clientes/create-cliente/create-cliente.component";
import { EditClienteComponent } from "./components/clientes/edit-cliente/edit-cliente.component";
import { IndexServiciosComponent } from "./components/servicios/index-servicios/index-servicios.component";
import { CreateServiciosComponent } from "./components/servicios/create-servicios/create-servicios.component";
import { EditServiciosComponent } from "./components/servicios/edit-servicios/edit-servicios.component";
import { IndexVentaComponent } from "./components/ventas/index-venta/index-venta.component";
import { CreateVentaComponent } from "./components/ventas/create-venta/create-venta.component";
import { ProspeccionClienteComponent } from "./components/clientes/buyer/prospeccion-cliente/prospeccion-cliente.component";
import { DashboardClienteComponent } from "./components/clientes/buyer/dashboard-cliente/dashboard-cliente.component";
import { InteresesClienteComponent } from "./components/clientes/buyer/prospeccion/intereses-cliente/intereses-cliente.component";
import { CorreosClienteComponent } from "./components/clientes/buyer/prospeccion/correos-cliente/correos-cliente.component";
import { LlamadasClienteComponent } from "./components/clientes/buyer/prospeccion/llamadas-cliente/llamadas-cliente.component";
import { TareasClienteComponent } from "./components/clientes/buyer/prospeccion/tareas-cliente/tareas-cliente.component";
import { DetallesVentaComponent } from "./components/ventas/detalles-venta/detalles-venta.component";
import { ContratoVentaComponent } from "./components/ventas/contrato-venta/contrato-venta.component";
import { ListasContactosComponent } from "./components/marketing/emails/listas-contactos/listas-contactos.component";
import { PagoVentaComponent } from "./components/ventas/pago-venta/pago-venta.component";
import { EmailCampaignsComponent } from "./components/marketing/emails/email-campaigns/email-campaigns.component";
import { SatisfaccionEncuestaComponent } from "./components/encuestas/satisfaccion-encuesta/satisfaccion-encuesta.component";
import { VerEncuestaVentaComponent } from "./components/ventas/ver-encuesta-venta/ver-encuesta-venta.component";

import { AuthGuard } from "./guards/auth.guard";
import { KpiMensualComponent } from "./components/rendimiento/kpi-mensual/kpi-mensual.component";
import { EditUserComponent } from "./components/user/edit-user/edit-user.component";
import { AdminGuard } from "./guards/admin.guard";

const appRoutes : Routes = [
    {path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard, AdminGuard]},

    {path: 'user/edit', component: EditUserComponent, canActivate: [AuthGuard]},

    {path: 'colaborador', component: IndexColaboradorComponent, canActivate: [AuthGuard, AdminGuard]},
    {path: 'colaborador/create', component: CreateColaboradorComponent, canActivate: [AuthGuard, AdminGuard]},
    {path: 'colaborador/:id', component: EditColaboradorComponent, canActivate: [AuthGuard, AdminGuard]},


    {path: 'cliente', component: IndexClienteComponent, canActivate: [AuthGuard]},
    {path: 'cliente/create', component: CreateClienteComponent, canActivate: [AuthGuard]},
    {path: 'cliente/:id', component: EditClienteComponent, canActivate: [AuthGuard]},
    {path: 'cliente/buyer/:id/dashboard', component: DashboardClienteComponent, canActivate: [AuthGuard]},
    {path: 'cliente/buyer/:id/prospeccion', component: ProspeccionClienteComponent, canActivate: [AuthGuard]},

    {path: 'cliente/buyer/:id/prospeccion/intereses', component: InteresesClienteComponent, canActivate: [AuthGuard]},
    {path: 'cliente/buyer/:id/prospeccion/correos', component: CorreosClienteComponent, canActivate: [AuthGuard]},
    {path: 'cliente/buyer/:id/prospeccion/llamadas', component: LlamadasClienteComponent, canActivate: [AuthGuard]},
    {path: 'cliente/buyer/:id/prospeccion/tareas', component: TareasClienteComponent, canActivate: [AuthGuard]},


    {path: 'servicios', component: IndexServiciosComponent, canActivate: [AuthGuard, AdminGuard]},
    {path: 'servicios/create', component: CreateServiciosComponent, canActivate: [AuthGuard, AdminGuard]},
    {path: 'servicios/:id', component: EditServiciosComponent, canActivate: [AuthGuard, AdminGuard]},

    {path: 'ventas', component: IndexVentaComponent, canActivate: [AuthGuard]},
    {path: 'ventas/create', component: CreateVentaComponent, canActivate: [AuthGuard]},
    {path: 'ventas/detalles/:id', component: DetallesVentaComponent, canActivate: [AuthGuard]},
    {path: 'ventas/contrato/:id', component: ContratoVentaComponent, canActivate: [AuthGuard]},
    {path: 'ventas/pagos/:id', component: PagoVentaComponent, canActivate: [AuthGuard]},
    {path: 'ventas/encuesta/:id', component: VerEncuestaVentaComponent, canActivate: [AuthGuard]},

    {path: 'marketing/email/listas', component: ListasContactosComponent, canActivate: [AuthGuard, AdminGuard]},
    {path: 'marketing/email/campaigns', component: EmailCampaignsComponent, canActivate: [AuthGuard, AdminGuard]},
    /* {path: 'rendimiento/mensual', component: KpiMensualComponent, canActivate: [AuthGuard]}, */

    ////////////////////////////////////Rutas publicas
    {path: 'encuesta-satisfaccion/:token', component: SatisfaccionEncuestaComponent},

    {path: '', component: LoginComponent},
]

export const appRoutingProviders : any[] = [];
export const routing : ModuleWithProviders<any> = RouterModule.forRoot(appRoutes);