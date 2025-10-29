import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../app/services/auth.service';

@Component({
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
  selector: 'app-login',
  template: `
  <ion-header><ion-toolbar><ion-title>Login</ion-title></ion-toolbar></ion-header>
  <ion-content class="ion-padding">
    <ion-item>
      <ion-label position="stacked">Correo</ion-label>
      <ion-input [(ngModel)]="email" type="email"></ion-input>
    </ion-item>
    <ion-item>
      <ion-label position="stacked">Contraseña</ion-label>
      <ion-input [(ngModel)]="password" type="password"></ion-input>
    </ion-item>
    <ion-button expand="full" (click)="login()">Iniciar sesión</ion-button>
    <ion-button fill="clear" routerLink="/register">Registrarse</ion-button>
  </ion-content>
  `
})
export class LoginPage {
  email = '';
  password = '';

  constructor(private auth: AuthService, private router: Router) {}

  login() {
    if (this.auth.login(this.email, this.password)) {
      this.router.navigateByUrl('/products');
    } else {
      alert('Credenciales incorrectas');
    }
  }
}
