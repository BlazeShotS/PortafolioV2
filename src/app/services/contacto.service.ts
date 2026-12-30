import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { MensajeContacto } from '../models/portafolio.model';
import { IdiomaService } from './idioma.service';
import { NotificacionService } from './notificacion.service';
import { PortafolioService } from './portafolio.service';

const FORMSUBMIT_ENDPOINT = 'https://formsubmit.co/ajax/abelpaulo.durandpalacios21@gmail.com';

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
   * Envío real del formulario mediante FormSubmit (AJAX / fetch con FormData).
   * Compatible con despliegues estáticos como Vercel sin necesidad de backend propio.
   */
  async enviarMensaje(datos: MensajeContacto): Promise<boolean> {
    const textos = this.idiomaService.textos();

    try {
      const formData = new FormData();
      formData.append('_subject', `Nuevo mensaje desde tu portafolio — ${datos.nombre}`);
      formData.append('_template', 'table');
      formData.append('_replyto', datos.correo);
      formData.append('_captcha', 'false');
      formData.append('Nombre', datos.nombre);
      formData.append('Correo', datos.correo);
      formData.append('Mensaje', datos.mensaje);

      const respuesta = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: formData,
      });

      const textoCrudo = await respuesta.text();
      let resultado: { success?: boolean | string; message?: string } = {};
      try {
        resultado = JSON.parse(textoCrudo) as { success?: boolean | string; message?: string };
      } catch {
        console.error('[FormSubmit] Respuesta no JSON:', respuesta.status, textoCrudo);
      }

      const enviadoOk =
        respuesta.ok && resultado.success !== false && resultado.success !== 'false';

      if (!enviadoOk) {
        console.error('[FormSubmit] Error al enviar:', {
          status: respuesta.status,
          resultado,
          textoCrudo,
        });

        const msg = (resultado.message ?? '').toLowerCase();
        if (msg.includes('activation') || msg.includes('activate')) {
          this.notificacionService.mostrar(
            'REVISA TU GMAIL Y ACTIVA EL FORMULARIO DE FORMSUBMIT.',
            5000,
          );
        } else if (resultado.message) {
          this.notificacionService.mostrar(resultado.message.toUpperCase(), 4500);
        } else {
          this.notificacionService.mostrar(textos.form_error, 3500);
        }
        return false;
      }

      this.notificacionService.mostrar(textos.form_sent, 3200);
      return true;
    } catch (error) {
      console.error('[FormSubmit] Error de red:', error);
      this.notificacionService.mostrar(textos.form_error, 3500);
      return false;
    }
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
