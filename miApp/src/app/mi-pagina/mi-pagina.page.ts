import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-mi-pagina',
  standalone: false,
  templateUrl: './mi-pagina.page.html',
  styleUrls: ['./mi-pagina.page.scss']
})

export class MiPaginaPage implements OnInit {
  alertButtons = ['OK'];
  checked = false;

  constructor() { }

  ngOnInit() {
  }

}
