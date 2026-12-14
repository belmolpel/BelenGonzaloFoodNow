import { Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import {
  IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton, IonContent,
  IonFooter, IonButton, IonBadge, IonIcon,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { restaurantOutline } from 'ionicons/icons';
import { PriceTagComponent } from '../../components/atoms/price-tag/price-tag.component';
import { MenuService } from '../../services/menu.service';

// SOLUCIÓ DEL DIA 4 · Detall de plat
// De moment mostra sempre el plat 101. A la SA3 l'id arribarà de la ruta (dish/:dishId).
const DISH_ID = 101;

@Component({
  selector: 'app-dish',
  imports: [
    PriceTagComponent,
    CurrencyPipe,
    IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton, IonContent,
    IonFooter, IonButton, IonBadge, IonIcon,
  ],
  templateUrl: './dish.page.html',
  styleUrl: './dish.page.scss',
})
export class DishPage {
  private menuService = inject(MenuService);

  dish = this.menuService.getDish(DISH_ID)!;
  restaurant = this.menuService.getRestaurant(this.dish.restaurantId)!;

  constructor() {
    addIcons({ restaurantOutline });
  }
}
