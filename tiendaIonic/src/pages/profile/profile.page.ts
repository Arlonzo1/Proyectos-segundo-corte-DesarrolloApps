import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../app/services/auth.service';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  imports: [IonicModule, CommonModule],
  selector: 'app-profile',
  template: `
  <ion-header><ion-toolbar><ion-title>Perfil</ion-title></ion-toolbar></ion-header>
  <ion-content class="ion-padding">
    <div *ngIf="user">
      <h2>{{ user.email }}</h2>
      <p>Usuario registrado en localStorage</p>
      <ion-button color="danger" (click)="logout()">Cerrar sesión</ion-button>
    </div>
    <div *ngIf="!user">
      <p>No hay usuario conectado</p>
      <ion-button routerLink="/login">Ir a login</ion-button>
    </div>
  </ion-content>
  `
})
export class ProfilePage {
  user: any;
  constructor(private auth: AuthService, private router: Router) {
    this.user = this.auth.getCurrentUser();
  }

  logout() {
    this.auth.logout();
    this.router.navigateByUrl('/login');
  }
}
