import { Component, OnDestroy, OnInit, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { IdiomaService } from '../../services/idioma.service';
import { TemaService } from '../../services/tema.service';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit, OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);
  readonly idiomaService = inject(IdiomaService);
  readonly temaService = inject(TemaService);

  readonly horaPeru = signal('00:00:00 PET');
  private relojId?: ReturnType<typeof setInterval>;

  private readonly formateadorPeru = new Intl.DateTimeFormat('es-PE', {
    timeZone: 'America/Lima',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    this.actualizarReloj();
    this.relojId = setInterval(() => this.actualizarReloj(), 1000);
  }

  ngOnDestroy(): void {
    if (this.relojId) {
      clearInterval(this.relojId);
    }
  }

  private actualizarReloj(): void {
    this.horaPeru.set(`${this.formateadorPeru.format(new Date())} PET`);
  }
}
