import { Component, OnDestroy, PLATFORM_ID, effect, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { SegmentoTypewriter } from '../../models/portafolio.model';
import { IdiomaService } from '../../services/idioma.service';
import { ContactoService } from '../../services/contacto.service';
import { PortafolioService } from '../../services/portafolio.service';

interface ParteRenderizada {
  tipo: 'texto' | 'salto';
  valor?: string;
  cls?: string;
}

@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero implements OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);
  readonly idiomaService = inject(IdiomaService);
  readonly contactoService = inject(ContactoService);
  readonly portafolioService = inject(PortafolioService);

  readonly partes = signal<ParteRenderizada[]>([]);
  private temporizador?: ReturnType<typeof setTimeout>;

  constructor() {
    effect(() => {
      const segmentos = this.idiomaService.textos().typewriter_segments;
      if (isPlatformBrowser(this.platformId)) {
        this.iniciarTypewriter(segmentos);
      } else {
        this.renderizarCompleto(segmentos);
      }
    });
  }

  ngOnDestroy(): void {
    if (this.temporizador) {
      clearTimeout(this.temporizador);
    }
  }

  private renderizarCompleto(segmentos: SegmentoTypewriter[]): void {
    const resultado: ParteRenderizada[] = [];
    for (const seg of segmentos) {
      for (const ch of seg.text) {
        if (ch === '\n') {
          resultado.push({ tipo: 'salto' });
        } else {
          resultado.push({ tipo: 'texto', valor: ch, cls: seg.cls });
        }
      }
    }
    this.partes.set(resultado);
  }

  private iniciarTypewriter(segmentos: SegmentoTypewriter[]): void {
    if (this.temporizador) {
      clearTimeout(this.temporizador);
    }

    const caracteres: ParteRenderizada[] = [];
    for (const seg of segmentos) {
      for (const ch of seg.text) {
        if (ch === '\n') {
          caracteres.push({ tipo: 'salto' });
        } else {
          caracteres.push({ tipo: 'texto', valor: ch, cls: seg.cls });
        }
      }
    }

    this.partes.set([]);
    let indice = 0;

    const avanzar = () => {
      if (indice >= caracteres.length) {
        return;
      }
      this.partes.update((actual) => [...actual, caracteres[indice]]);
      indice++;
      this.temporizador = setTimeout(avanzar, 38);
    };

    avanzar();
  }
}
