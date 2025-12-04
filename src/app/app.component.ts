import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { OverviewComponent } from './components/overview/overview.component';
import { SetupComponent } from "./components/setup/setup.component";
import { StructureComponent } from "./components/structure/structure.component";
import { ConclusionComponent } from "./components/conclusion/conclusion.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, OverviewComponent, SetupComponent, StructureComponent, ConclusionComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  nombreProyecto = 'Tutorial de Angular';
  descripcion = "Esto es tutorial basico de angular para la asignatura Desarrollo de aplicaciones en red (UNIR 2025/26)";
  alumno = "Diego Andres Torralba Soldevilla";
}
