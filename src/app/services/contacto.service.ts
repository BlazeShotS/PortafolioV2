import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { MensajeContacto } from '../models/portafolio.model';
import { IdiomaService } from './idioma.service';
import { NotificacionService } from './notificacion.service';
import { PortafolioService } from './portafolio.service';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'; //Dirección a la que Angular envía los datos.
const WEB3FORMS_ACCESS_KEY = 'b4187174-1fc6-4290-8704-d9b177e5fc5a'; // Identifica tu formulario y el correo destinatario asociado.  | Access Key pública de Web3Forms (diseñada para usarse en el frontend).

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
   * Envío real del formulario mediante Web3Forms (fetch con FormData).
   * Compatible con despliegues estáticos como Vercel sin necesidad de backend propio.
   */
  async enviarMensaje(datos: MensajeContacto): Promise<boolean> {
    const textos = this.idiomaService.textos();

    try {
      const formData = new FormData();
      formData.append('access_key', WEB3FORMS_ACCESS_KEY);
      formData.append('subject', `Nuevo mensaje desde tu portafolio — ${datos.nombre}`);
      formData.append('from_name', 'Portafolio Abel Durand');
      formData.append('name', datos.nombre);
      formData.append('email', datos.correo);
      formData.append('replyto', datos.correo);
      formData.append('message', datos.mensaje);

      const respuesta = await fetch(WEB3FORMS_ENDPOINT, {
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
        console.error('[Web3Forms] Respuesta no JSON:', respuesta.status, textoCrudo);
      }

      const enviadoOk = respuesta.ok && resultado.success !== false && resultado.success !== 'false';

      if (!enviadoOk) {
        console.error('[Web3Forms] Error al enviar:', {
          status: respuesta.status,
          resultado,
          textoCrudo,
        });

        this.notificacionService.mostrar(textos.form_error, 3500);
        return false;
      }

      this.notificacionService.mostrar(textos.form_sent, 3200);
      return true;
    } catch (error) {
      console.error('[Web3Forms] Error de red:', error);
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
