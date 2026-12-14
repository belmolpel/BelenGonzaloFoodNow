import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonSearchbar,
  IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent,
  IonBadge, IonChip, IonLabel, IonIcon, IonToggle, IonGrid, IonRow, IonCol,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { locationOutline, starOutline, timeOutline, bicycleOutline } from 'ionicons/icons';
import { MenuService } from '../../services/menu.service';
import { Restaurant } from '../../models/restaurant.model';

// SOLUCIÓ DEL DIA 4 · Home adaptada del codi generat per Figma
// - Dia 2 (kata): servei injectat, @for, cerca amb [(ngModel)], estat buit i «Només oberts»
// - Dia 3: estructura amb components Ionic (ion-card, ion-chip, ion-grid) i tokens

@Component({
  selector: 'app-home',
  imports: [
    FormsModule, CurrencyPipe, DecimalPipe, RouterLink,
    IonHeader, IonToolbar, IonTitle, IonContent, IonSearchbar,
    IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent,
    IonBadge, IonChip, IonLabel, IonIcon, IonToggle, IonGrid, IonRow, IonCol,
  ],
  templateUrl: './home.page.html',
  styleUrl: './home.page.scss',
})
export class HomePage {
  private menuService = inject(MenuService);

  restaurants: Restaurant[] = this.menuService.getRestaurants();
  cuisines: string[] = [...new Set(this.restaurants.map((r) => r.cuisine))];
  searchTerm = '';
  selectedCuisine = '';
  onlyOpen = false;

  constructor() {
    addIcons({ locationOutline, starOutline, timeOutline, bicycleOutline });
  }

  get filteredRestaurants(): Restaurant[] {
    const term = this.searchTerm.trim().toLowerCase();
    return this.restaurants.filter((r) => {
      const matchesTerm = !term || r.name.toLowerCase().includes(term) || r.cuisine.toLowerCase().includes(term);
      const matchesCuisine = !this.selectedCuisine || r.cuisine === this.selectedCuisine;
      const matchesOpen = !this.onlyOpen || r.isOpen;
      return matchesTerm && matchesCuisine && matchesOpen;
    });
  }

  toggleCuisine(cuisine: string): void {
    this.selectedCuisine = this.selectedCuisine === cuisine ? '' : cuisine;
  }
}
