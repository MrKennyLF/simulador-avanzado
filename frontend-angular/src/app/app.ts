import { Component } from '@angular/core';
// Ajusta la ruta de importación si tu estructura de carpetas es ligeramente distinta
import { SimulatorDashboardComponent } from './simulator-dashboard/simulator-dashboard'; 

@Component({
  selector: 'app-root',
  standalone: true,
  // Reemplazamos RouterOutlet por nuestro componente
  imports: [SimulatorDashboardComponent], 
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  title = 'dashboard-control';
}