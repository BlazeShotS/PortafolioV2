import { Component, inject } from '@angular/core';
import { IdiomaService } from '../../services/idioma.service';
import { PortafolioService } from '../../services/portafolio.service';

@Component({
  selector: 'app-stack',
  standalone: true,
  templateUrl: './stack.html',
  styleUrl: './stack.css',
})
export class Stack {
  readonly idiomaService = inject(IdiomaService);
  readonly portafolioService = inject(PortafolioService);
}
