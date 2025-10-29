import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MiPaginaPage } from './mi-pagina.page';

describe('MiPaginaPage', () => {
  let component: MiPaginaPage;
  let fixture: ComponentFixture<MiPaginaPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(MiPaginaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
