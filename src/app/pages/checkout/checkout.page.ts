import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonBackButton,
  IonContent,
} from '@ionic/angular';

@Component({
  imports: [
    ReactiveFormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonBackButton,
    IonContent,
  ],
  selector: 'app-checkout',
  styleUrl: './checkout.page.scss',
  templateUrl: './checkout.page.html',
})
export class CheckoutPage {
  private fb = inject(FormBuilder);

  // Formulari reactiu: les regles de validació viuen ací, no a la plantilla
  form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    phone: ['', [Validators.required, Validators.pattern(/^[6-9]\d{8}$/)]],
    address: ['', [Validators.required, Validators.minLength(5)]],
    paymentMethod: ['card', Validators.required],
    notes: ['', Validators.maxLength(200)],
  });
}