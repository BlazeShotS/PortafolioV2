import { Injectable } from '@angular/core';
import { CategoriaStack, Proyecto } from '../models/portafolio.model';

@Injectable({ providedIn: 'root' })
export class PortafolioService {
  readonly correo = 'abel@durand.dev';
  readonly githubUrl = 'https://github.com';
  readonly linkedinUrl = 'https://linkedin.com';

  readonly proyectos: Proyecto[] = [
    {
      id: '01',
      categoria: 'Matrícula',
      imagen: 'images/Matricula.jpg',
      tituloKey: 'proj1_title',
      descripcionKey: 'proj1_desc',
      tecnologias: ['Java', 'Spring Boot', 'Angular', 'JWT'],
      repositorios: [
        { etiqueta: 'Code · Backend', url: 'https://github.com/BlazeShotS/Matricula-Universitaria' },
        { etiqueta: 'Code · Frontend', url: 'https://github.com/BlazeShotS/Frontend-Matricula-Universitaria' },
      ],
    },
    {
      id: '02',
      categoria: 'Librería',
      imagen: 'images/Libreria.jpg',
      tituloKey: 'proj2_title',
      descripcionKey: 'proj2_desc',
      tecnologias: ['Python', 'Django', 'MySQL'],
      repositorios: [
        { etiqueta: 'Code', url: 'https://github.com/BlazeShotS/Sistema-Libreria' },
      ],
    },
    {
      id: '03',
      categoria: 'Deportes',
      imagen: 'images/Deportes.jpg',
      tituloKey: 'proj3_title',
      descripcionKey: 'proj3_desc',
      tecnologias: ['PHP', 'MySQL', 'Bootstrap'],
      repositorios: [
        { etiqueta: 'Code', url: 'https://github.com/BlazeShotS/Deportes' },
      ],
    },
    {
      id: '04',
      categoria: 'MovilTech',
      imagen: 'images/MovilTech.jpg',
      tituloKey: 'proj4_title',
      descripcionKey: 'proj4_desc',
      tecnologias: ['Java', 'Spring Boot', 'Thymeleaf'],
      repositorios: [
        { etiqueta: 'Code', url: 'https://github.com/BlazeShotS/Tienda-Celulares-Marcos-de-Desarrollo-' },
      ],
    },
  ];

  readonly stackCategorias: CategoriaStack[] = [
    {
      tituloKey: 'stack_be',
      icono: 'fa-solid fa-server text-acid text-sm',
      items: [
        { nombre: 'Java 17+', icono: 'fa-brands fa-java w-4 text-center text-base', color: '#F89820' },
        { nombre: 'Spring Boot', icono: 'fa-solid fa-leaf w-4 text-center', color: '#6DB33F' },
        { nombre: 'Python', icono: 'fa-brands fa-python w-4 text-center text-base', color: '#FFD43B' },
        { nombre: 'Django', icono: 'fa-solid fa-layer-group w-4 text-center', color: '#44B78B' },
      ],
    },
    {
      tituloKey: 'stack_fe',
      icono: 'fa-solid fa-code text-acid text-sm',
      items: [
        { nombre: 'Angular', icono: 'fa-brands fa-angular w-4 text-center text-base', color: '#DD0031' },
        { nombre: 'HTML / CSS / JS', icono: 'fa-brands fa-html5 w-4 text-center text-base', color: '#E34F26' },
        { nombre: 'SASS / CSS3', icono: 'fa-brands fa-sass w-4 text-center text-base', color: '#CC6699' },
        { nombre: 'Bootstrap 5', icono: 'fa-brands fa-bootstrap w-4 text-center text-base', color: '#7952B3' },
      ],
    },
    {
      tituloKey: 'stack_php',
      icono: 'fa-brands fa-php text-acid text-base',
      items: [
        { nombre: 'PHP', icono: 'fa-brands fa-php w-4 text-center text-base', color: '#777BB4' },
        { nombre: 'Laravel', icono: 'fa-brands fa-laravel w-4 text-center text-base', color: '#FF2D20' },
        { nombre: 'MySQL', icono: 'fa-solid fa-database w-4 text-center', color: '#4479A1' },
        { nombre: 'Thymeleaf', icono: 'fa-solid fa-seedling w-4 text-center', color: '#005F0F' },
      ],
    },
    {
      tituloKey: 'stack_ops',
      icono: 'fa-solid fa-cloud text-acid text-sm',
      items: [
        { nombre: 'AWS Cloud', icono: 'fa-brands fa-aws w-4 text-center text-base', color: '#FF9900' },
        { nombre: 'EC2 / RDS', icono: 'fa-solid fa-hard-drive w-4 text-center', color: '#F59E0B' },
        { nombre: 'Vercel', icono: 'fa-solid fa-play -rotate-90 w-4 text-center text-xs text-white' },
        { nombre: 'Git / GitHub', icono: 'fa-brands fa-git-alt w-4 text-center text-base', color: '#F05032' },
      ],
    },
  ];

  readonly comandosTerminal: Record<string, string> = {
    help: 'Comandos disponibles: <span class="text-acid">whoami</span>, <span class="text-acid">stack</span>, <span class="text-acid">projects</span>, <span class="text-acid">contact</span>, <span class="text-acid">clear</span>',
    whoami:
      'Abel Durand — Full Stack Engineer. Enfoque en rendimiento, arquitectura limpia y código mantenible.',
    stack:
      'Backend: Java 17+, Spring Boot, Python, Django, PHP, Laravel.<br>Frontend: Angular, HTML, CSS, JS, SASS, Bootstrap 5.<br>Cloud: AWS (EC2, RDS), Vercel, Git / GitHub.',
    projects:
      '01. Matrícula (Java/Spring Boot/Angular/JWT)<br>02. Librería (Python/Django/MySQL)<br>03. Deportes (PHP/MySQL/Bootstrap)<br>04. MovilTech (Java/Spring Boot/Thymeleaf)',
    contact: 'Email: <span class="text-acid">abel@durand.dev</span> | GitHub: github.com/abeldurand',
  };
}
