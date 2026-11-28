import { Component, OnInit } from '@angular/core';
import { Router } from "@angular/router";
import { AuthDService } from "../../services/auth-d.service";
import { AuthAdminService } from '../../services/auth-admin.service';
import { NgForm } from '@angular/forms';
import { getApiUrl } from '../../services/api-config';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  error1:boolean;
  error2:boolean;
  error3:boolean;
  temp2:any;
  estadoServidor:string;
  mensajeServidor:string;

  constructor(private AuthAdminService: AuthAdminService, private AuthDService: AuthDService, private router: Router) { }

  ngOnInit() {
    this.error1 = false;
    this.error2 = false;
    this.error3 = false;

    this.verificarServidor();
  }

  onLoginDocente(form):void{
    //console.log('login Docente', form.value);
    this.error1 = false;
    this.error2 = false;
    this.error3 = false;

    this.AuthDService.loginDocente(form.value).subscribe(res => {
      //console.log('login Docente', res);
      this.temp2 = res;

      if(this.temp2.Estado == "Error Servidor"){
      this.error1 = false;
      this.error2 = false;
      this.error3 = true;
      }
      if(this.temp2.Estado == "Error Login"){
        this.error1 = true;
        this.error2 = false;
        this.error3 = false;
      }
      if(this.temp2.Estado != "Error Servidor" && this.temp2.Estado != "Error Login"){
        this.error1 = false;
        this.error2 = false;
        this.error3 = false;
        this.router.navigate(['/inicioProfesores']);
      }
    });
  }

  onLoginAdmin(form):void{
    //console.log('Login Admin', form.value);
    const LoginAdmin = {
      nombre_usuario: form.value.correo_electronico,
      contrasena: form.value.contrasena
    }
    this.error1 = false;
    this.error2 = false;
    this.error3 = false;

    this.AuthAdminService.loginAdmin(LoginAdmin).subscribe(res => {
      //console.log('login Docente', res);
      this.temp2 = res;

      if(this.temp2.Estado == "Error Servidor"){
      this.error1 = false;
      this.error2 = false;
      this.error3 = true;
      }
      if(this.temp2.Estado == "Error Login"){
        this.error1 = false;
        this.error2 = true;
        this.error3 = false;
      }
      if(this.temp2.Estado != "Error Servidor" && this.temp2.Estado != "Error Login"){
        this.error1 = false;
        this.error2 = false;
        this.error3 = false;
        this.router.navigate(['/inicioAdmin']);
      }
    });
  }

  onLoginVisitante(){
    //console.log('login Visitante');
    this.router.navigate(['/busquedaVisitante']);
  }

  verificarServidor(){
    this.estadoServidor = 'checking';
    this.mensajeServidor = 'Verificando el servicio...';
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    fetch(`${getApiUrl()}/prueba`, { signal: controller.signal })
      .then(response => {
        if (response.ok) {
          this.estadoServidor = 'ok';
          this.mensajeServidor = 'El servicio Smart-FC está funcionando';
        } else {
          this.estadoServidor = 'error';
          this.mensajeServidor = 'El servicio no está disponible, intenta más tarde';
        }
      })
      .catch(() => {
        this.estadoServidor = 'error';
        this.mensajeServidor = 'El servicio no está disponible, intenta más tarde';
      })
      .finally(() => clearTimeout(timeout));
  }

  downloadApp(){
    const urlLoad = 'assets/SmartFC-App.apk';
    window.open(urlLoad, "_blank");
  }

  resetForm(form?: NgForm) {
    if (form) {
      form.reset();
      window.scrollTo(0, 0);
    }
  }

}
