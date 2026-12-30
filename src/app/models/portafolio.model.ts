export type Idioma = 'es' | 'en';
export type Tema = 'dark' | 'light';

export interface SegmentoTypewriter {
  text: string;
  cls: string;
}

export interface EnlaceRepositorio {
  etiqueta: string;
  url: string;
}

export interface Proyecto {
  id: string;
  categoria: string;
  imagen: string;
  tituloKey: keyof DiccionarioIdioma;
  descripcionKey: keyof DiccionarioIdioma;
  tecnologias: string[];
  repositorios: EnlaceRepositorio[];
}

export interface TecnologiaItem {
  nombre: string;
  icono: string;
  color?: string;
  claseExtra?: string;
}

export interface CategoriaStack {
  tituloKey: keyof DiccionarioIdioma;
  icono: string;
  items: TecnologiaItem[];
}

export interface LineaTerminal {
  tipo: 'entrada' | 'salida';
  contenido: string;
}

export interface MensajeContacto {
  nombre: string;
  correo: string;
  mensaje: string;
}

export interface DiccionarioIdioma {
  nav_work: string;
  nav_stack: string;
  nav_terminal: string;
  nav_contact: string;
  hero_badge: string;
  hero_desc: string;
  hero_cta_work: string;
  typewriter_segments: SegmentoTypewriter[];
  work_kicker: string;
  work_title: string;
  proj1_title: string;
  proj1_desc: string;
  proj2_title: string;
  proj2_desc: string;
  proj3_title: string;
  proj3_desc: string;
  proj4_title: string;
  proj4_desc: string;
  stack_kicker: string;
  stack_title: string;
  stack_be: string;
  stack_fe: string;
  stack_php: string;
  stack_ops: string;
  term_kicker: string;
  term_title: string;
  term_desc: string;
  contact_kicker: string;
  contact_title: string;
  copy_btn: string;
  form_name_lbl: string;
  form_name_ph: string;
  form_email_lbl: string;
  form_email_ph: string;
  form_msg_lbl: string;
  form_msg_ph: string;
  form_submit: string;
  form_sending: string;
  form_sent: string;
  form_error: string;
  footer_note: string;
  toast_dark: string;
  toast_light: string;
  toast_copied: string;
  toast_copy_error: string;
}
