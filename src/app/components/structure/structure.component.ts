import { AfterViewInit, Component, ElementRef } from '@angular/core';

@Component({
  selector: 'app-structure',
  imports: [],
  templateUrl: './structure.component.html',
  styleUrl: './structure.component.css'
})
export class StructureComponent implements AfterViewInit {
  constructor(private el: ElementRef) {}

  ngAfterViewInit(): void {
    const preElements: NodeListOf<HTMLElement> =
      this.el.nativeElement.querySelectorAll('pre');
    preElements.forEach((pre: HTMLElement) => {
      const button = pre.querySelector('.copy-button') as HTMLButtonElement;
      const code = pre.querySelector('code') as HTMLElement;
      if (button && code) {
        button.addEventListener('click', () => {
          navigator.clipboard.writeText(code.textContent || '').then(() => {
            button.textContent = '¡Copiado!';
            setTimeout(() => (button.textContent = 'Copiar'), 1500);
          });
        });
      }
    });

    const titulo = document.getElementById('titulo-colapsable');
    const contenido = document.getElementById('contenido-colapsable');

    titulo?.addEventListener('click', () => {
      if (contenido) {
        contenido.style.display =
          contenido.style.display === 'none' ? 'block' : 'none';
      }
    });
  }
}
