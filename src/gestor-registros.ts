import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: `app-gestor-requerimientos`,
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `

  <div class="fondo">

    <div class="contenedor">

      <h2>Gestor de requerimientos</h2>

      <div class="input-group">
        <input
          type="text" 
          [(ngModel)]="nuevoRequerimiento" 
          placeholder="Ej: Como usuario, quiero iniciar sesión..."
          (keyup.enter)="agregarRequerimiento()"
        >
        <button class="btn-primary" (click)="agregarRequerimiento()">
         Registrar 
        </button>
      </div>

      <hr>

      <ul *ngIf="listaRequerimientos.length >0; 
      else listaVacia">
      <li class="requerimiento-item" *ngFor="let registro of listaRequerimientos;
      let i = index"> 
      {{registro}}

      <button class="btn-elminar" (click)="eliminarRequerimiento(i)"> X </button>

      </li>

      </ul>

      <ng-template #listaVacia> 
      
        <div class="empty-state"> 

          <p>El backlog está vacío. ¡Buen trabajo equipo!</p>
    
        </div>

      </ng-template>

    </div>

  </div>

  `,

  styles: [
    `

    /* Variables de color */
    .fondo {
      height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
      background: linear-gradient(135deg, #1E3A8A 0%, #0F172A 100%);
      font-family: 'Segoe UI', 'Inter', system-ui, sans-serif;
    }

    .contenedor {
      background: rgba(255, 255, 255, 0.98);
      backdrop-filter: blur(0px);
      border-radius: 24px;
      padding: 2rem;
      width: 550px;
      max-width: 90%;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
      border: 1px solid rgba(255, 255, 255, 0.2);
    }

    h2 {
      color: #1E3A8A;
      margin-bottom: 1.5rem;
      font-size: 1.5rem;
      text-align: center;
      font-weight: 600;
    }

     /* Grupo de input */
     .input-group {
      display: flex;
      gap: 0.75rem;
      margin-bottom: 1.5rem;
    }

    input {
      flex: 1;
      padding: 0.75rem 1rem;
      border: 2px solid #E5E7EB;
      border-radius: 12px;
      font-size: 0.95rem;
      transition: all 0.2s ease;
      font-family: inherit;
    }

    input:focus {
      outline: none;
      border-color: #2563EB;
      box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
    }

    /* Botón primario - Azul */
    .btn-crear {
      background: linear-gradient(135deg, #2563EB, #1D4ED8);
      color: white;
      border: none;
      padding: 0.75rem 1.5rem;
      border-radius: 12px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s ease;
      font-family: inherit;
    }

    .btn-crear:hover {
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(37, 99, 235, 0.3);
    }

    .btn-crear:active {
      transform: translateY(0);
    }

    hr {
      margin: 1.5rem 0;
      border: none;
      border-top: 2px solid #E5E7EB;
    }

    /* Contenedor de la lista */
    .listaRequerimientos {
      max-height: 350px;
      overflow-y: auto;
      margin-bottom: 1rem;
    }

    /* Cada item de requerimiento */
    .requerimiento-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0.875rem 1rem;
      background: #F9FAFB;
      border-radius: 12px;
      margin-bottom: 0.75rem;
      transition: all 0.2s ease;
      border: 1px solid #E5E7EB;
    }

    .requerimiento-item:hover {
      background: #F3F4F6;
      transform: translateX(4px);
    }

    .requerimiento-texto {
      color: #1F2937;
      font-size: 0.95rem;
      font-weight: 500;
      word-break: break-word;
      flex: 1;
    }

    /* Botón eliminar - Rojo */
    .btn-elminar {
      background: #DC2626;
      color: white;
      border: none;
      width: 32px;
      height: 32px;
      border-radius: 8px;
      font-weight: bold;
      cursor: pointer;
      transition: all 0.2s ease;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1rem;
      margin-left: 0.75rem;
    }

    .btn-elminar:hover {
      background: #B91C1C;
      transform: scale(1.05);
    }

    .btn-elminar:active {
      transform: scale(0.95);
    }

    /* Estado vacío */
    .empty-state {
      text-align: center;
      padding: 2.5rem 1.5rem;
      background: linear-gradient(135deg, #FEF3C7, #FFFBEB);
      border-radius: 16px;
      border: 2px dashed #F59E0B;
    }

    .empty-state p {
      color: #92400E;
      font-size: 1rem;
      font-weight: 600;
      margin: 0 0 0.5rem 0;
    }


    /* Scroll personalizado */
    .lista-item::-webkit-scrollbar {
      width: 6px;
    }

    .lista-item::-webkit-scrollbar-track {
      background: #E5E7EB;
      border-radius: 10px;
    }

    .lista-item::-webkit-scrollbar-thumb {
      background: #2563EB;
      border-radius: 10px;
    }

  `,
  ],
})
export class GestorRequerimientosComponent {
  nuevoRequerimiento: string = '';
  listaRequerimientos: string[] = [];

  agregarRequerimiento() {
    if (this.nuevoRequerimiento.trim() !== '') {
      this.listaRequerimientos.push(this.nuevoRequerimiento);
      this.nuevoRequerimiento = '';
    }
  }

  eliminarRequerimiento(indice: number) {
    this.listaRequerimientos.splice(indice, 1);
  }
}
