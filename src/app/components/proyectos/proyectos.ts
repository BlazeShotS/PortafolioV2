import { Component, inject } from '@angular/core';
import { IdiomaService } from '../../services/idioma.service';
import { PortafolioService } from '../../services/portafolio.service';

@Component({
  selector: 'app-proyectos',
  standalone: true,
  templateUrl: './proyectos.html',
  styleUrl: './proyectos.css',
})
export class Proyectos {
  readonly idiomaService = inject(IdiomaService);
  readonly portafolioService = inject(PortafolioService);
}
