import { Component, OnInit } from '@angular/core';

import { ActivatedRoute, Router } from '@angular/router';
import { ColaboradorService } from '../../../services/colaborador.service';
declare var $:any;

@Component({
  selector: 'app-edit-user',
  templateUrl: './edit-user.component.html',
  styleUrls: ['./edit-user.component.css']
})
export class EditUserComponent implements OnInit {

  public btn_load = false;
  public email: string = '';
  public password: string = '';
  public new_password: string = '';
  public confirm_password: string = '';
  public token = localStorage.getItem('token');

  public showPassword: boolean = false;
  public showNewPassword: boolean = false;
  public showConfirmPassword: boolean = false;

  constructor(
    private userService: ColaboradorService,
    private route: ActivatedRoute,
    private _router: Router
  ) { }

  ngOnInit(): void {
    // Obtener el email del usuario desde el almacenamiento local o algún otro método
    let str_user: any = localStorage.getItem('user');
    let user = JSON.parse(str_user);
    this.email = user.email;
  }

  togglePasswordVisibility(field: string) {
    if (field === 'password') {
      this.showPassword = !this.showPassword;
    } else if (field === 'new_password') {
      this.showNewPassword = !this.showNewPassword;
    } else if (field === 'confirm_password') {
      this.showConfirmPassword = !this.showConfirmPassword;
    }
  }

  cambiar_pass() {
    const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*])(?=.*\d).{8,}$/;

    if (this.new_password !== this.confirm_password) {
      $.notify('Las contraseñas no coinciden', { 
        type: 'warning',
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
    } else if (!passwordRegex.test(this.new_password)) {
      $.notify('La nueva contraseña debe tener al menos 8 caracteres, una letra mayúscula, un símbolo y un número', { 
        type: 'danger',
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
    }else if (this.password == this.new_password) {
      $.notify('No puedes cambiar a la misma contraseña', { 
        type: 'danger',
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
    } else {
      this.btn_load = true;
      this.userService.cambiar_pass(this.email, this.password, this.new_password, this.token).subscribe(
        response => {
          if (response.message == 'Contraseña Cambiada') {
            $.notify(response.message, { 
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
            this.password = '';
            this.new_password = '';
            this.confirm_password = '';
            this._router.navigate(['/dashboard']);
          } else {
            $.notify(response.message, { 
              type: 'danger',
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
          }
          this.btn_load = false;
        },
        error => {
          console.error('Error al cambiar la contraseña', error);
          this.btn_load = false;
        }
      );
    }
  }
}


