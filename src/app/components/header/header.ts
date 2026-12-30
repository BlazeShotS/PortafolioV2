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

  readonly horaUtc = signal('00:00:00 UTC');
  private relojId?: ReturnType<typeof setInterval>;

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
    const ahora = new Date();
    const hh = String(ahora.getUTCHours()).padStart(2, '0');
    const mm = String(ahora.getUTCMinutes()).padStart(2, '0');
    const ss = String(ahora.getUTCSeconds()).padStart(2, '0');
    this.horaUtc.set(`${hh}:${mm}:${ss} UTC`);
  }
}
