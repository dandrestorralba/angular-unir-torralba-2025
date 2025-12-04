import { AfterViewInit, Component, ElementRef } from '@angular/core';

@Component({
  selector: 'app-overview',
  imports: [],
  templateUrl: './overview.component.html',
  styleUrl: './overview.component.css'
})
export class OverviewComponent implements AfterViewInit {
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
  }
}