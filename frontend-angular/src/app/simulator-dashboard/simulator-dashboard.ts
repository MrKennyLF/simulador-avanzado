import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { DecimalPipe } from '@angular/common';
// Declaramos la variable global que inyecta el loader de Unity
declare var createUnityInstance: any;

@Component({
  selector: 'app-simulator-dashboard',
  standalone: true,
  imports: [DecimalPipe], // <-- 2. Inyección de la dependencia en el componente
  templateUrl: './simulator-dashboard.html',
  styleUrls: ['./simulator-dashboard.css']
})
export class SimulatorDashboardComponent implements OnInit {
  @ViewChild('unityCanvas', { static: true }) unityCanvas!: ElementRef<HTMLCanvasElement>;
  
  private unityInstance: any;
  public currentTension: number = 0.01;

  constructor() { }

  ngOnInit(): void {
    this.initUnity();
  }

  private initUnity(): void {
    const canvas = this.unityCanvas.nativeElement;
    
    const buildUrl = "/unity-build/Build";
    const config = {
      dataUrl: buildUrl + "/build-webgl.data",
      frameworkUrl: buildUrl + "/build-webgl.framework.js",
      codeUrl: buildUrl + "/build-webgl.wasm",
      streamingAssetsUrl: "StreamingAssets",
      companyName: "Luis Fernando Moreno Aguilar",
      productName: "SimulationCore",
      productVersion: "1.0",
    };

    const script = document.createElement("script");
    script.src = buildUrl + "/build-webgl.loader.js";
    script.onload = () => {
      createUnityInstance(canvas, config, (progress: number) => {
        console.log(`Cargando Simulador: ${progress * 100}%`);
      }).then((instance: any) => {
        this.unityInstance = instance;
        console.log("Motor de simulación inicializado correctamente.");
      }).catch((message: any) => {
        console.error("Error crítico al cargar Unity:", message);
      });
    };
    document.body.appendChild(script);
  }

  public onTensionChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.currentTension = parseFloat(target.value);
    
    if (this.unityInstance) {
      this.unityInstance.SendMessage('Plane', 'UpdateTensionFromWeb', this.currentTension);
    }
  }
}