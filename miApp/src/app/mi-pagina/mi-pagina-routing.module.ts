import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { MiPaginaPage } from './mi-pagina.page';

const routes: Routes = [
  {
    path: '',
    component: MiPaginaPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MiPaginaPageRoutingModule {}
