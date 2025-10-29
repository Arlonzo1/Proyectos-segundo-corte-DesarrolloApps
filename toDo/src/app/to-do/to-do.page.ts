import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonButtons, IonBackButton, IonInput, IonItem, IonList, IonLabel, IonCheckbox } from '@ionic/angular/standalone';


@Component({
  selector: 'app-to-do',
  templateUrl: './to-do.page.html',
  styleUrls: ['./to-do.page.scss'],
  standalone: true,
  imports: [IonCheckbox, 
    IonLabel, IonList, IonItem, IonBackButton, IonButtons, 
    IonContent, IonHeader, IonTitle, IonToolbar, 
    CommonModule, FormsModule, IonButton, IonInput
  ]
})
export class ToDoPage implements OnInit {

  actividad: string = "";
  listadoActividades: string[] = [];

  constructor() { }

  ngOnInit() {
  }

  agregarActividad(){
    console.log(this.actividad);
    this.listadoActividades.push(this.actividad);
    this.actividad = "";
  }

}
