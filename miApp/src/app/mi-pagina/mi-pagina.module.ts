import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonCheckbox, IonicModule } from '@ionic/angular';

import { MiPaginaPageRoutingModule } from './mi-pagina-routing.module';

import { MiPaginaPage } from './mi-pagina.page';
import { RouterModule } from '@angular/router';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    MiPaginaPageRoutingModule,
    RouterModule
  ],

  declarations: [MiPaginaPage]
})
export class MiPaginaPageModule {}

