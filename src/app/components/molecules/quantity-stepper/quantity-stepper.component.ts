import { Component, computed, input, output } from '@angular/core';
import { IonButton, IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { addOutline, removeOutline } from 'ionicons/icons';

/**
 * MOLÈCULA · Selector de quantitat (dia 5)
 * Dos botons (− i +) i el número entre ells.
 *
 * És un component «controlat»: no guarda la quantitat, la rep del pare
 * amb [quantity] i li avisa dels canvis amb (quantityChange).
 * Com que l'output es diu igual que l'input + «Change», el pare pot fer
 * servir la sintaxi de doble enllaç: [(quantity)]="...".
 *
 * Ús: <fn-quantity-stepper [(quantity)]="count" [max]="10" label="Pizza margarita" />
 */
@Component({
  selector: 'fn-quantity-stepper',
  imports: [IonButton, IonIcon],
  templateUrl: './quantity-stepper.component.html',
  styleUrl: './quantity-stepper.component.scss',
})
export class QuantityStepperComponent {
  // Entrades amb valors per defecte: el component funciona encara que el pare només passe label
  quantity = input(0);
  min = input(0);
  max = input(10);

  // Obligatori: el lector de pantalla ha de saber de quin plat és la quantitat
  label = input.required<string>();

  // Eixida: avisa el pare amb la quantitat nova
  quantityChange = output<number>();

  // Prevenció d'errors (3.4): els botons es desactiven als límits
  canDecrease = computed(() => this.quantity() > this.min());
  canIncrease = computed(() => this.quantity() < this.max());

  constructor() {
    addIcons({ addOutline, removeOutline });
  }

  decrease(): void {
    if (this.canDecrease()) {
      this.quantityChange.emit(this.quantity() - 1);
    }
  }

  increase(): void {
    if (this.canIncrease()) {
      this.quantityChange.emit(this.quantity() + 1);
    }
  }
}
