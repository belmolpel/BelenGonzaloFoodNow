import { Component, input, output } from '@angular/core';
import { IonBadge, IonNote } from '@ionic/angular';
import { Dish } from '../../../models/dish.model';
import { PriceTagComponent } from '../../atoms/price-tag/price-tag.component';
import { QuantityStepperComponent } from '../../molecules/quantity-stepper/quantity-stepper.component';

/**
 * ORGANISME · Targeta de plat (dia 5)
 * Junta un àtom (PriceTag) i una molècula (QuantityStepper) amb les dades d'un plat.
 *
 * No sap res del MenuService ni del carretó: rep el plat i la quantitat
 * i retorna la quantitat nova. Així es pot reutilitzar a la Carta, a la Cerca o al Carretó.
 *
 * Ús: <fn-dish-card [dish]="dish" [quantity]="qty" (quantityChange)="setQuantity(dish.id, $event)" (open)="openDish(dish)" />
 */
@Component({
  selector: 'fn-dish-card',
  imports: [IonBadge, IonNote, PriceTagComponent, QuantityStepperComponent],
  templateUrl: './dish-card.component.html',
  styleUrl: './dish-card.component.scss',
})
export class DishCardComponent {
  dish = input.required<Dish>();
  quantity = input(0);

  // Màxim per plat: evita comandes de 99 pizzes per error
  maxQuantity = input(10);

  quantityChange = output<number>();

  // L'usuari vol veure el detall del plat. La targeta no sap on és el detall: ho decideix la pàgina.
  open = output<void>();
}
