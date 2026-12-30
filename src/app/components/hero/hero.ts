import { Component, OnDestroy, PLATFORM_ID, effect, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { SegmentoTypewriter } from '../../models/portafolio.model';
import { IdiomaService } from '../../services/idioma.service';
import { ContactoService } from '../../services/contacto.service';
import { PortafolioService } from '../../services/portafolio.service';

interface BloqueRenderizado {
  texto: string;
  cls: string;
  saltoAntes: boolean;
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

  readonly bloques = signal<BloqueRenderizado[]>([]);
  private temporizador?: ReturnType<typeof setTimeout>;

  constructor() {
    effect(() => {
      const segmentos = this.idiomaService.textos().typewriter_segments;
      if (isPlatformBrowser(this.platformId)) {
        this.iniciarTypewriter(segmentos);
      } else {
        this.bloques.set(this.construirBloques(segmentos, Number.MAX_SAFE_INTEGER));
      }
    });
  }

  ngOnDestroy(): void {
    if (this.temporizador) {
      clearTimeout(this.temporizador);
    }
  }

  private construirBloques(segmentos: SegmentoTypewriter[], limite: number): BloqueRenderizado[] {
    const resultado: BloqueRenderizado[] = [];
    let restantes = limite;

    for (const seg of segmentos) {
      if (restantes <= 0) {
        break;
      }

      const recorte = seg.text.slice(0, restantes);
      restantes -= recorte.length;

      const lineas = recorte.split('\n');
      lineas.forEach((linea, index) => {
        if (index > 0 || linea.length > 0) {
          resultado.push({
            texto: linea,
            cls: seg.cls,
            saltoAntes: index > 0,
          });
        }
      });
    }

    return resultado;
  }

  private iniciarTypewriter(segmentos: SegmentoTypewriter[]): void {
    if (this.temporizador) {
      clearTimeout(this.temporizador);
    }

    const total = segmentos.reduce((acc, seg) => acc + seg.text.length, 0);
    let actual = 0;
    this.bloques.set([]);

    const avanzar = () => {
      if (actual >= total) {
        return;
      }
      actual++;
      this.bloques.set(this.construirBloques(segmentos, actual));
      this.temporizador = setTimeout(avanzar, 38);
    };

    avanzar();
  }
}
