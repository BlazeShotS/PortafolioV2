import { Component, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { IdiomaService } from '../../services/idioma.service';
import { ContactoService } from '../../services/contacto.service';
import { PortafolioService } from '../../services/portafolio.service';

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contacto.html',
  styleUrl: './contacto.css',
})
export class Contacto {
  readonly idiomaService = inject(IdiomaService);
  readonly contactoService = inject(ContactoService);
  readonly portafolioService = inject(PortafolioService);

  readonly nombre = signal('');
  readonly correo = signal('');
  readonly mensaje = signal('');
  readonly enviando = signal(false);

  async enviar(form: NgForm): Promise<void> {
    if (form.invalid || this.enviando()) {
      return;
    }

    this.enviando.set(true);
    try {
      const enviado = await this.contactoService.enviarMensaje({
        nombre: this.nombre().trim(),
        correo: this.correo().trim(),
        mensaje: this.mensaje().trim(),
      });
      if (enviado) {
        this.nombre.set('');
        this.correo.set('');
        this.mensaje.set('');
        form.resetForm();
      }
    } finally {
      this.enviando.set(false);
    }
  }
}
