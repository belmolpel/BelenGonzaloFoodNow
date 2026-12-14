import { Component } from '@angular/core';
import {
  IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton, IonContent,
  IonButton, IonChip, IonLabel, IonBadge,
} from '@ionic/angular';
import { PriceTagComponent } from '../../components/atoms/price-tag/price-tag.component';
import { QuantityStepperComponent } from '../../components/molecules/quantity-stepper/quantity-stepper.component';

// SOLUCIÓ DEL DIA 4 · Guia d'estil: ensenya tots els tokens de src/theme/variables.scss.
// Activeu el mode fosc del sistema (o a les DevTools: Rendering > prefers-color-scheme)
// per a comprovar que la guia també es veu bé en fosc.

interface ColorSwatch {
  name: string;
  variable: string;
  textVariable: string;
  contrast: string;
}

interface TypeStep {
  label: string;
  variable: string;
  size: string;
}

@Component({
  selector: 'app-style-guide',
  imports: [
    PriceTagComponent, QuantityStepperComponent,
    IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton, IonContent,
    IonButton, IonChip, IonLabel, IonBadge,
  ],
  templateUrl: './style-guide.page.html',
  styleUrl: './style-guide.page.scss',
})
export class StyleGuidePage {
  // Dia 5 · prova del QuantityStepper amb doble enllaç [(quantity)]
  demoQuantity = 0;

  colors: ColorSwatch[] = [
    { name: 'Primary', variable: '--ion-color-primary', textVariable: '--ion-color-primary-contrast', contrast: 'clar 5,18:1 · fosc 7,94:1 (AA)' },
    { name: 'Secondary', variable: '--ion-color-secondary', textVariable: '--ion-color-secondary-contrast', contrast: 'clar 5,47:1 · fosc 9,65:1 (AA)' },
    { name: 'Tertiary', variable: '--ion-color-tertiary', textVariable: '--ion-color-tertiary-contrast', contrast: 'clar 5,02:1 · fosc 10,65:1 (AA)' },
  ];

  typeScale: TypeStep[] = [
    { label: '2xl · títol de pantalla', variable: '--fn-text-2xl', size: '31 px' },
    { label: 'xl · títol de secció', variable: '--fn-text-xl', size: '25 px' },
    { label: 'lg · títol de targeta', variable: '--fn-text-lg', size: '20 px' },
    { label: 'base · text', variable: '--fn-text-base', size: '16 px' },
    { label: 'sm · text secundari', variable: '--fn-text-sm', size: '14 px' },
  ];

  spacing: string[] = ['--fn-space-1', '--fn-space-2', '--fn-space-3', '--fn-space-4', '--fn-space-5', '--fn-space-6'];
}
