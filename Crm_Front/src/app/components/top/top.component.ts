import { Component, OnDestroy, OnInit } from '@angular/core';
import { TareasService } from '../../services/tareas.service';
import { io } from 'socket.io-client';
import { GLOBAL } from '../../services/global';


declare var KTLayoutAside: any;

@Component({
  selector: 'app-top',
  templateUrl: './top.component.html',
  styleUrls: ['./top.component.css']
})
export class TopComponent implements OnInit, OnDestroy {
  public urlSocket = GLOBAL.urlSocket;
  public user: any = {};
  public tareas: any[] = [];
  private socket: any;
  public token = localStorage.getItem('token');
  public errorMessage: string = '';

  constructor(private tareasService: TareasService) {
    const strUser = localStorage.getItem('user');
    this.user = JSON.parse(strUser || '{}');
  }

  ngOnInit(): void {
    this.initializeAside();
    this.setupSocket();
    this.listarTareas();
    this.handlePushSubscription();
  }

  // Añadir métodos faltantes
  private initializeAside(): void {
    setTimeout(() => KTLayoutAside.init('kt_aside'), 50);
  }

  private setupSocket(): void {
    this.socket = io(this.urlSocket);
    this.socket.on('updateTasks', (tareas: any[]) => this.tareas = tareas);
  }

  private async handlePushSubscription(): Promise<void> {
    try {
      if (!('serviceWorker' in navigator)) {
        this.errorMessage = 'Tu navegador no soporta Service Workers';
        return;
      }

      const registration = await navigator.serviceWorker.register('/assets/sw.js');
      const subscription = await registration.pushManager.getSubscription();

      if (subscription) {
        const exists = await this.checkExistingSubscription(subscription);
        if (!exists) await this.saveSubscription(subscription);
      } else {
        const newSubscription = await this.createSubscription(registration);
        await this.saveSubscription(newSubscription);
      }

    } catch (error) {
      this.errorMessage = `Error: ${(error as Error).message}`;
      console.error('Error en handlePushSubscription:', error);
    }
  }

  // Método faltante 1: checkExistingSubscription
  private async checkExistingSubscription(subscription: PushSubscription): Promise<boolean> {
    try {
      const response = await this.tareasService.checkSubscription({
        userId: this.user._id,
        endpoint: subscription.endpoint
      }).toPromise();
      
      return response.exists;
    } catch (error) {
      console.error('Error al verificar suscripción:', error);
      return false;
    }
  }

  // Método faltante 2: createSubscription
  private async createSubscription(registration: ServiceWorkerRegistration): Promise<PushSubscription> {
    try {
      const vapidPublicKey = GLOBAL.VAPID_PUBLIC_KEY;
      const convertedKey = this.urlBase64ToUint8Array(vapidPublicKey);
      
      return await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: convertedKey
      });
    } catch (error) {
      throw new Error('Error creando suscripción: ' + (error as Error).message);
    }
  }

  // Método faltante 3: saveSubscription
  private async saveSubscription(subscription: PushSubscription): Promise<void> {
    try {
      await this.tareasService.saveSubscription({
        userId: this.user._id,
        subscription: subscription
      }).toPromise();
      
      console.log('Suscripción guardada correctamente');
    } catch (error) {
      console.error('Error guardando suscripción:', error);
      throw error;
    }
  }

  // Resto de métodos...
  listarTareas() {
    this.tareasService.listar_tareas_asignadas_usuario(this.token).subscribe(
      response => this.tareas = response.data,
      error => console.error(error)
    );
  }

  logout() {
    localStorage.clear();
    window.location.reload();
  }

  urlBase64ToUint8Array(base64String: string): Uint8Array {
    const padding = '='.repeat((4 - base64String.length % 4) % 4);
    const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
    const rawData = window.atob(base64);
    const outputArray = new Uint8Array(rawData.length);

    for (let i = 0; i < rawData.length; ++i) {
      outputArray[i] = rawData.charCodeAt(i);
    }
    return outputArray;
  }

  ngOnDestroy(): void {
    if (this.socket) this.socket.disconnect();
  }
}