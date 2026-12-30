import { Injectable, PLATFORM_ID, inject, signal, computed } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Tema } from '../models/portafolio.model';
import { IdiomaService } from './idioma.service';
import { NotificacionService } from './notificacion.service';

@Injectable({ providedIn: 'root' })
export class TemaService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly idiomaService = inject(IdiomaService);
  private readonly notificacionService = inject(NotificacionService);

  readonly tema = signal<Tema>('dark');
  readonly esClaro = computed(() => this.tema() === 'light');
  readonly icono = computed(() => (this.esClaro() ? 'fa-solid fa-moon' : 'fa-solid fa-sun'));

  alternarTema(): void {
    const siguiente: Tema = this.esClaro() ? 'dark' : 'light';
    this.tema.set(siguiente);

    if (isPlatformBrowser(this.platformId)) {
      if (siguiente === 'light') {
        document.documentElement.setAttribute('data-theme', 'light');
      } else {
        document.documentElement.removeAttribute('data-theme');
      }
    }

    const textos = this.idiomaService.textos();
    this.notificacionService.mostrar(siguiente === 'light' ? textos.toast_light : textos.toast_dark);
  }
}
