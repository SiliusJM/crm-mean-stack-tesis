import { Injectable } from '@angular/core';
import { CanActivate,  Router } from '@angular/router';
import { TestService } from '../services/test.service';

@Injectable({
  providedIn: 'root'
})

export class AdminGuard implements CanActivate {
  
  constructor(
    private _router: Router,
    private _testService: TestService
  ) { }
  
  canActivate(): any {
    if (this._testService.getUserRole() !== 'Administrador') {
        this._router.navigate(['/cliente']); // Redirige a una página de acceso denegado
        return false;
      }

    return true;
  }
}