import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./tabs/tabs.page').then((m) => m.TabsPage),
    children: [
      { path: 'home', loadComponent: () => import('./pages/home/home.page').then((m) => m.HomePage) },
      { path: 'search', loadComponent: () => import('./pages/search/search.page').then((m) => m.SearchPage) },
      { path: 'cart', loadComponent: () => import('./pages/cart/cart.page').then((m) => m.CartPage) },
      { path: 'profile', loadComponent: () => import('./pages/profile/profile.page').then((m) => m.ProfilePage) },
      { path: '', redirectTo: 'home', pathMatch: 'full' },
    ],
  },
  // Pantalles de segon nivell (fora de les pestanyes, amb botó de tornar).
  // A la SA3 passaran a ser rutes dinàmiques: restaurant/:id i dish/:dishId
  { path: 'restaurant/:id', loadComponent: () => import('./pages/restaurant/restaurant.page').then((m) => m.RestaurantPage) },
  { path: 'dish/:dishId', loadComponent: () => import('./pages/dish/dish.page').then((m) => m.DishPage) },
  { path: 'checkout', loadComponent: () => import('./pages/checkout/checkout.page').then((m) => m.CheckoutPage) },
  { path: 'style-guide', loadComponent: () => import('./pages/style-guide/style-guide.page').then((m) => m.StyleGuidePage) },
  { path: '**', redirectTo: '' },
];
