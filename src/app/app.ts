import { Component, HostListener, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Header } from './components/header/header';
import { Hero } from './components/hero/hero';
import { Proyectos } from './components/proyectos/proyectos';
import { Stack } from './components/stack/stack';
import { Terminal } from './components/terminal/terminal';
import { Contacto } from './components/contacto/contacto';
import { Footer } from './components/footer/footer';
import { Toast } from './components/toast/toast';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Header, Hero, Proyectos, Stack, Terminal, Contacto, Footer, Toast],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly platformId = inject(PLATFORM_ID);
  readonly progresoScroll = signal(0);

  @HostListener('document:mousemove', ['$event'])
  onMouseMove(evento: MouseEvent): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    document.documentElement.style.setProperty('--x', `${evento.clientX}px`);
    document.documentElement.style.setProperty('--y', `${evento.clientY}px`);
  }

  @HostListener('window:scroll')
  onScroll(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    const doc = document.documentElement;
    const total = doc.scrollHeight - doc.clientHeight;
    this.progresoScroll.set(total > 0 ? (doc.scrollTop / total) * 100 : 0);
  }
}
