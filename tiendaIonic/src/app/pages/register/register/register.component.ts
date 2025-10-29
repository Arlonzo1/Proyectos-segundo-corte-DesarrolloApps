import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
  selector: 'app-register',
  template: `

  <ion-header><ion-toolbar><ion-title>Registro</ion-title></ion-toolbar></ion-header>
  
  <ion-content class="ion-padding">
    <ion-input placeholder="Correo" [(ngModel)]="email"></ion-input>
    <ion-input placeholder="Contraseña" type="password" [(ngModel)]="password"></ion-input>
    <ion-button expand="full" (click)="register()">Registrar</ion-button>
  </ion-content>

  `
})

export class RegisterComponent {
  email = '';
  password = '';

  constructor(private auth: AuthService, private router: Router) {}

  register() {
    this.auth.register({ email: this.email, password: this.password });
    alert('Usuario registrado correctamente');
    this.router.navigateByUrl('/login');
  }
}

