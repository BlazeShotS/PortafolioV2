import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class NotificacionService {
  readonly mensaje = signal('Copiado al portapapeles');
  readonly visible = signal(false);
  private temporizador?: ReturnType<typeof setTimeout>;

  mostrar(mensaje: string, duracionMs = 2200): void {
    this.mensaje.set(mensaje);
    this.visible.set(true);
    if (this.temporizador) {
      clearTimeout(this.temporizador);
    }
    this.temporizador = setTimeout(() => {
      this.visible.set(false);
    }, duracionMs);
  }
}
