import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { colorPaletteOutline } from 'ionicons/icons';

@Component({
  selector: 'app-profile',
  imports: [RouterLink, IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonIcon],
  template: `
    <ion-header>
      <ion-toolbar color="primary">
        <ion-title>Perfil</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content>
      <ion-list>
        <ion-item button routerLink="/style-guide">
          <ion-icon name="color-palette-outline" slot="start" aria-hidden="true" />
          <ion-label>Guia d'estil</ion-label>
        </ion-item>
      </ion-list>
    </ion-content>
  `,
})
export class ProfilePage {
  constructor() {
    addIcons({ colorPaletteOutline });
  }
}
