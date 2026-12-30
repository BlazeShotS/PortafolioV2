import { Injectable, PLATFORM_ID, inject, signal, computed } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { DiccionarioIdioma, Idioma } from '../models/portafolio.model';

const DICCIONARIO: Record<Idioma, DiccionarioIdioma> = {
  es: {
    nav_work: '[01] Trabajo',
    nav_stack: '[02] Stack',
    nav_terminal: '[03] Terminal',
    nav_contact: '[04] Contacto',
    hero_badge: 'Disponible para proyectos · Remoto',
    hero_desc:
      'Ingeniero Full Stack con 2 años diseñando sistemas escalables, APIs de baja latencia e interfaces rápidas sin librerías innecesarias.',
    hero_cta_work: 'Ver proyectos →',
    typewriter_segments: [
      { text: 'Construyo\nsoftware que\n', cls: '' },
      { text: 'aguantan', cls: 'text-acid italic font-normal' },
      { text: ' el tráfico\ny marcan la\ndiferencia.', cls: '' },
    ],
    work_kicker: '[01] Proyectos Destacados',
    work_title: 'Sistemas en producción',
    proj1_title: 'Sistema de Matrículas',
    proj1_desc:
      'Este sistema permite que los estudiantes de la Universidad Nova se matriculen según su mérito, evitando sobrecargas de solicitudes en el sistema y asegurando que todos puedan matricularse en la fecha indicada.',
    proj2_title: 'Sistema de Librería',
    proj2_desc:
      'Este sistema permite que los clientes de la librería realicen sus compras a través de la plataforma web, mejorando la experiencia de usuario y facilitando el trabajo del personal.',
    proj3_title: 'Sistema de deportes',
    proj3_desc:
      'Este sistema está orientado al sector deportivo, permitiendo que los clientes realicen compras en línea, mientras que los trabajadores pueden gestionar productos, categorías y usuarios de manera eficiente.',
    proj4_title: 'Sistema de celulares',
    proj4_desc:
      'Este sistema está diseñado para tiendas de tecnología que venden celulares al por mayor y menor. Se desarrolló un e-commerce para facilitar las compras en línea y optimizar la experiencia del usuario.',
    stack_kicker: '[02] Stack de Tecnologías',
    stack_title: 'Herramientas con las que construyo',
    stack_be: 'Dominio Backend',
    stack_fe: 'Frontend Moderno',
    stack_php: 'PHP & Ecosistema',
    stack_ops: 'DevOps & Cloud',
    term_kicker: '[03] Interfaz CLI',
    term_title: 'Si prefieres la consola, úsala.',
    term_desc:
      'Escribe un comando o pulsa los atajos rápidos para consultar mi stack, proyectos o forma de contacto.',
    contact_kicker: '[04] Contacto Directo',
    contact_title: '¿Tienes un problema real que resolver con código?',
    copy_btn: 'COPIAR',
    form_name_lbl: 'Nombre',
    form_name_ph: 'Tu nombre',
    form_email_lbl: 'Correo',
    form_email_ph: 'tu@empresa.com',
    form_msg_lbl: 'Mensaje',
    form_msg_ph: 'Cuéntame brevemente sobre el proyecto, plazos o reto técnico...',
    form_submit: 'Enviar mensaje →',
    form_sending: 'ENVIANDO...',
    form_sent: 'MENSAJE ENVIADO. TE RESPONDO PRONTO.',
    form_error: 'NO SE PUDO ENVIAR EL MENSAJE. INTENTA DE NUEVO.',
    footer_note: 'Lima, Perú',
    toast_dark: 'MODO OSCURO',
    toast_light: 'MODO CLARO',
    toast_copied: 'EMAIL COPIADO: abel@durand.dev',
    toast_copy_error: 'ERROR AL COPIAR',
  },
  en: {
    nav_work: '[01] Work',
    nav_stack: '[02] Stack',
    nav_terminal: '[03] Terminal',
    nav_contact: '[04] Contact',
    hero_badge: 'Available for projects · Remote',
    hero_desc:
      'Full Stack Engineer with 6 years designing scalable systems, low-latency APIs, and fast interfaces without bloated libraries.',
    hero_cta_work: 'View projects →',
    typewriter_segments: [
      { text: 'I build\nsoftware that\n', cls: '' },
      { text: 'handles', cls: 'text-acid italic font-normal' },
      { text: ' traffic\nand makes a\ndifference.', cls: '' },
    ],
    work_kicker: '[01] Featured Projects',
    work_title: 'Production systems',
    proj1_title: 'Enrollment System',
    proj1_desc:
      'Allows students at Universidad Nova to enroll based on academic merit, preventing request overload and ensuring everyone can register on their scheduled date.',
    proj2_title: 'Bookstore System',
    proj2_desc:
      'Enables bookstore customers to complete purchases through a web platform, improving the user experience and streamlining staff operations.',
    proj3_title: 'Sports Store System',
    proj3_desc:
      'Built for the sports retail sector, enabling online shopping for customers while staff efficiently manage products, categories, and users.',
    proj4_title: 'Phone Store E-commerce',
    proj4_desc:
      'Designed for tech stores selling smartphones wholesale and retail. Features an e-commerce platform that simplifies online ordering and optimizes UX.',
    stack_kicker: '[02] Tech Stack',
    stack_title: 'Tools I build with',
    stack_be: 'Backend Mastery',
    stack_fe: 'Modern Frontend',
    stack_php: 'PHP & Ecosystem',
    stack_ops: 'DevOps & Cloud',
    term_kicker: '[03] CLI Interface',
    term_title: 'Prefer the console? Use it.',
    term_desc:
      'Type a command or click the quick shortcuts to inspect my stack, projects, or contact details.',
    contact_kicker: '[04] Direct Contact',
    contact_title: 'Have a real problem to solve with code?',
    copy_btn: 'COPY',
    form_name_lbl: 'Name',
    form_name_ph: 'Your name',
    form_email_lbl: 'Email',
    form_email_ph: 'you@company.com',
    form_msg_lbl: 'Message',
    form_msg_ph: 'Tell me briefly about the project, timeline, or technical challenge...',
    form_submit: 'Send message →',
    form_sending: 'SENDING...',
    form_sent: 'MESSAGE SENT. I WILL REPLY SOON.',
    form_error: 'FAILED TO SEND MESSAGE. PLEASE TRY AGAIN.',
    footer_note: 'Lima, Perú',
    toast_dark: 'DARK MODE',
    toast_light: 'LIGHT MODE',
    toast_copied: 'EMAIL COPIED: abel@durand.dev',
    toast_copy_error: 'COPY ERROR',
  },
};

@Injectable({ providedIn: 'root' })
export class IdiomaService {
  private readonly platformId = inject(PLATFORM_ID);
  readonly idioma = signal<Idioma>('es');
  readonly textos = computed<DiccionarioIdioma>(() => DICCIONARIO[this.idioma()]);
  readonly etiquetaBoton = computed(() => (this.idioma() === 'es' ? 'ES / EN' : 'EN / ES'));

  alternarIdioma(): void {
    const siguiente: Idioma = this.idioma() === 'es' ? 'en' : 'es';
    this.idioma.set(siguiente);
    if (isPlatformBrowser(this.platformId)) {
      document.documentElement.lang = siguiente;
    }
  }
}
