import { Component, input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';

/** Mides possibles de l'etiqueta de preu. */
export type PriceTagSize = 'sm' | 'md' | 'lg';

/**
 * ÀTOM · Etiqueta de preu (dia 4)
 * Mostra un import en euros amb el format local (9,50 €).
 *
 * Ús: <fn-price-tag [amount]="dish.price" size="lg" />
 */
@Component({
  selector: 'fn-price-tag',
  imports: [CurrencyPipe],
  template: `<span class="price" [class]="size()">{{ amount() | currency: 'EUR' }}</span>`,
  styles: `
    .price {
      font-weight: 700;
      color: var(--ion-text-color);
      white-space: nowrap;
    }
    .sm { font-size: var(--fn-text-sm); }
    .md { font-size: var(--fn-text-base); }
    .lg { font-size: var(--fn-text-xl); color: var(--ion-color-primary); }
  `,
})
export class PriceTagComponent {
  // Obligatori: sense preu no té sentit mostrar l'etiqueta
  amount = input.required<number>();

  // Opcional: si el pare no diu res, la mida és «md»
  size = input<PriceTagSize>('md');
}
