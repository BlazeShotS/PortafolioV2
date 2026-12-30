import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { MensajeContacto } from '../models/portafolio.model';
import { IdiomaService } from './idioma.service';
import { NotificacionService } from './notificacion.service';
import { PortafolioService } from './portafolio.service';

@Injectable({ providedIn: 'root' })
export class ContactoService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly idiomaService = inject(IdiomaService);
  private readonly notificacionService = inject(NotificacionService);
  private readonly portafolioService = inject(PortafolioService);

  copiarCorreo(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const correo = this.portafolioService.correo;
    const textos = this.idiomaService.textos();

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard
        .writeText(correo)
        .then(() => this.notificacionService.mostrar(textos.toast_copied))
        .catch(() => this.copiarConFallback(correo, textos.toast_copied, textos.toast_copy_error));
      return;
    }

    this.copiarConFallback(correo, textos.toast_copied, textos.toast_copy_error);
  }

  /**
   * Envío simulado (modo prueba).
   * Cuando se defina el backend o proveedor de correo, se reemplaza aquí sin tocar los componentes.
   */
  enviarMensaje(datos: MensajeContacto): Promise<boolean> {
    console.info('[ContactoService - Modo prueba] Mensaje recibido:', datos);
    this.notificacionService.mostrar(this.idiomaService.textos().form_sent);
    return Promise.resolve(true);
  }

  private copiarConFallback(valor: string, mensajeOk: string, mensajeError: string): void {
    const input = document.createElement('input');
    input.value = valor;
    document.body.appendChild(input);
    input.select();
    try {
      document.execCommand('copy');
      this.notificacionService.mostrar(mensajeOk);
    } catch {
      this.notificacionService.mostrar(mensajeError);
    } finally {
      document.body.removeChild(input);
    }
  }
}
