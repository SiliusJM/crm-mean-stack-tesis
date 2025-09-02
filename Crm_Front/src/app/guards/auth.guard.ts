import { Injectable } from '@angular/core';
import { CanActivate,  Router } from '@angular/router';
import { TestService } from '../services/test.service';

@Injectable({
  providedIn: 'root'
})

export class AuthGuard implements CanActivate {
  
  constructor(
    private _router: Router,
    private _testService: TestService
  ) { }
  
  canActivate(): any {
    let access:any = this._testService.isAuthenticated();

    if (!access) {
      this._router.navigate(['']);
      /* return false; */
    }

    return true;
  }
}
