import { Component, computed, inject, input, signal } from '@angular/core';
import { Router,  RouterLink } from '@angular/router';
import { DecimalPipe } from '@angular/common';
import {
  IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton, IonContent,
  IonList, IonListHeader, IonIcon, IonFooter,IonButton,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { starOutline, timeOutline } from 'ionicons/icons';
import { MenuService } from '../../services/menu.service';
import { Dish, DishCategory, DISH_CATEGORY_LABELS } from '../../models/dish.model';
import { DishCardComponent } from '../../components/organisms/dish-card/dish-card.component';
import { PriceTagComponent } from '../../components/atoms/price-tag/price-tag.component';

// SOLUCIÓ DEL DIA 5 · PART 1 · Carta feta amb components (DishCard + QuantityStepper)
// De moment mostra sempre el restaurant 1. A la part 2 l'id arribarà de la ruta (restaurant/:id).
//const RESTAURANT_ID = 1;


@Component({
  selector: 'app-restaurant',
  imports: [
    DecimalPipe, DishCardComponent, PriceTagComponent,
    IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton, IonContent,
    IonList, IonListHeader, IonIcon, IonFooter, IonButton, RouterLink
  ],
  templateUrl: './restaurant.page.html',
  styleUrl: './restaurant.page.scss',
})
export class RestaurantPage {
  private menuService = inject(MenuService);
  private router = inject(Router);
  id = input.required<string>();
  restaurant = computed(() => this.menuService.getRestaurant(Number(this.id())));
  dishes = computed<Dish[]>(() => this.menuService.getDishes(Number(this.id())));
  categories: DishCategory[] = ['starters', 'mains', 'desserts', 'drinks'];
  categoryLabels = DISH_CATEGORY_LABELS;



  // Quantitat triada de cada plat, per id. La pàgina és l'única que la guarda:
  // les targetes només la mostren i avisen quan canvia.
  quantities = signal<Record<number, number>>({});

  // Resum per al peu: es recalcula només quan canvien les quantitats
  itemCount = computed(() =>
    Object.values(this.quantities()).reduce((sum, q) => sum + q, 0),
  );
  total = computed(() =>
    this.dishes().reduce((sum, d) => sum + d.price * (this.quantities()[d.id] ?? 0), 0),
  );

  constructor() {
    addIcons({ starOutline, timeOutline });
  }

  dishesIn(category: DishCategory): Dish[] {
    return this.dishes().filter((d) => d.category === category);
  }

  // Output «open» de DishCard: la pàgina decideix on es va.
  // De moment el Detall mostra sempre el plat 101; a la part 2 es passarà dish.id a la ruta.
  openDish(dish: Dish): void {
    this.router.navigate(['/dish', dish.id]);
  }

  quantityOf(dishId: number): number {
    return this.quantities()[dishId] ?? 0;
  }

  // Rep l'output de DishCard i actualitza l'estat (es crea un objecte nou perquè el signal canvie)
  setQuantity(dishId: number, quantity: number): void {
    this.quantities.update((current) => ({ ...current, [dishId]: quantity }));
  }
}
