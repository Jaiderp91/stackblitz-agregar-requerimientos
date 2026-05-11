import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { GestorRequerimientosComponent } from './gestor-registros';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [GestorRequerimientosComponent],
  template: `
    <h1>Bienvenido al {{ name }}!</h1>
     <app-gestor-requerimientos> </app-gestor-requerimientos>
  `,
})
export class App {
  name = 'gestor requerimientos';
}

bootstrapApplication(App);
