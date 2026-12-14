# FoodNow · Solució del dia 5, part 1

Estat esperat al final de la **primera sessió** del dia 5. Parteix de la solució del dia 4 (`PriceTag` i `QuantityStepper`).

- Organisme `DishCard` (`components/organisms/dish-card/`) amb `dish`, `quantity`, `quantityChange` i `open`; estats seleccionat i no disponible.
- Carta feta amb `DishCard` dins del `@for`, amb les quantitats en un `signal` de la pàgina.
- Ampliació: peu amb el nombre de plats i el total, calculats amb `computed()`.

**Què NO porta (és la part 2, la feu vosaltres):** les rutes continuen sent `restaurant` i `dish` sense paràmetre. La Carta mostra sempre el restaurant 1 (`RESTAURANT_ID`) i el Detall, el plat 101 (`DISH_ID`). L'output `open` de `DishCard` ja navega a `/dish`, però sense l'id del plat. Seguiu la part 2 de la fitxa (passos 5 a 9) a partir d'ací.

## Què ha de funcionar

| Pas | Què es comprova | On |
|---|---|---|
| 1-2 · `DishCard` | `dish` obligatori, `quantity`, `quantityChange`, `open`; usa `PriceTag` i `QuantityStepper`; reenvia l'output | `organisms/dish-card/` |
| 3 · Estats | Seleccionat (vora i fons) i no disponible (sense selector, «No disponible avui») | `dish-card.component.*` |
| 4 · Carta | `@for` amb `track dish.id`; `signal` amb `update()` i objecte nou | `restaurant.page.*` |
| Ampliació | `ion-footer` amb `itemCount` i `total` amb `computed()` | `restaurant.page.*` |

## Com arrancar-la

```
npm install
npx ng serve
```

Obriu una carta des de l'Inici, sumeu plats amb el selector i comproveu que el peu s'actualitza.

## Convenció de noms

Tot el codi en **anglés**; comentaris, textos que veu l'usuari i documentació en **valencià**.
