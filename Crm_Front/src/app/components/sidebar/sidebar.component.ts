import { Component, OnInit } from '@angular/core';
declare var KTLayoutAsideToggle: any;

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent implements OnInit{
  
  public user:any={};
  public admin = false;
  public userRole = '';

  constructor() {
    let str_user:any = localStorage.getItem('user');
    this.user = JSON.parse(str_user);
    
    console.log(this.user);
  }
  
  ngOnInit(): void {
    setTimeout(() => {
      KTLayoutAsideToggle.init('kt_aside_toggle');
    }, 50);
    this.verificar_rol();
  }


  verificar_rol(){
    if(this.user.rol == 'Administrador'){
      this.admin = true;
    }else{
      this.admin = false;
    }
  }


}
