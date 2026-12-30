import { Component, ElementRef, ViewChild, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LineaTerminal } from '../../models/portafolio.model';
import { IdiomaService } from '../../services/idioma.service';
import { PortafolioService } from '../../services/portafolio.service';

@Component({
  selector: 'app-terminal',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './terminal.html',
  styleUrl: './terminal.css',
})
export class Terminal {
  readonly idiomaService = inject(IdiomaService);
  private readonly portafolioService = inject(PortafolioService);

  @ViewChild('salidaRef') salidaRef?: ElementRef<HTMLDivElement>;

  readonly atajos = ['help', 'whoami', 'stack', 'projects', 'contact', 'clear'];
  readonly comandoActual = signal('');

  readonly lineas = signal<LineaTerminal[]>([
    { tipo: 'entrada', contenido: 'whoami' },
    {
      tipo: 'salida',
      contenido:
        'Abel Durand — Full Stack Engineer (Java, Spring Boot, Python, Django, Angular). Escribe <span class="text-white">help</span> para ver los comandos disponibles.',
    },
  ]);

  ejecutarComando(comandoCrudo: string): void {
    const cmd = comandoCrudo.trim().toLowerCase();
    if (!cmd) {
      return;
    }

    if (cmd === 'clear') {
      this.lineas.set([]);
      return;
    }

    const respuesta =
      this.portafolioService.comandosTerminal[cmd] ??
      `Comando no encontrado: <span class="text-white">${this.escaparHtml(cmd)}</span>. Escribe <span class="text-acid">help</span>.`;

    this.lineas.update((actual) => [
      ...actual,
      { tipo: 'entrada', contenido: cmd },
      { tipo: 'salida', contenido: respuesta },
    ]);

    setTimeout(() => {
      const el = this.salidaRef?.nativeElement;
      if (el) {
        el.scrollTop = el.scrollHeight;
      }
    });
  }

  enviarFormulario(): void {
    this.ejecutarComando(this.comandoActual());
    this.comandoActual.set('');
  }

  private escaparHtml(texto: string): string {
    return texto
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }
}
