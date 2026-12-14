# Inventari de components de FoodNow (dia 4)

Exemple d'inventari fet a partir de les pantalles de la SA1 (Home, Carta, Detall de plat i Guia d'estil). El vostre ha d'eixir de les **vostres** pantalles: pot tindre més o menys peces.

**Criteri:** una peça és un component si es repeteix (en una pantalla o en diverses) o si té un comportament propi. El nivell el decideix què conté, no la mida.

## Àtoms

Peces mínimes. No contenen cap altre component propi i no saben res de FoodNow.

| Component | Què és | On apareix | Inputs previstos |
| --- | --- | --- | --- |
| `PriceTag` | Preu en euros amb format local | Carta, Detall, Home (enviament), peu de la Carta | `amount` (obligatori), `size` |
| `RatingBadge` | Estrella i valoració | Home, capçalera de la Carta | `rating` (obligatori) |
| `DietBadge` | Etiqueta «Vegetarià» | Carta, Detall | `label` |
| `DeliveryTime` | Rellotge i minuts | Home, Carta | `minutes` (obligatori) |

## Molècules

Unes quantes peces que fan una funció junta.

| Component | Què junta | On apareix | Inputs / outputs previstos |
| --- | --- | --- | --- |
| `QuantityStepper` | Botó −, número, botó + | Carta, Detall, Carretó (SA3) | `quantity`, `min`, `max`, `label` / `quantityChange` |
| `CuisineFilter` | Fila de `ion-chip` per tipus de cuina | Home | `cuisines`, `selected` / `selectedChange` |
| `RestaurantMeta` | `RatingBadge` + `DeliveryTime` + preu d'enviament | Home, Carta | `restaurant` |

## Organismes

Seccions amb sentit per si soles. Poden contenir àtoms i molècules.

| Component | Què conté | On apareix | Inputs / outputs previstos |
| --- | --- | --- | --- |
| `DishCard` | Nom, descripció, `PriceTag`, `DietBadge`, `QuantityStepper` | Carta, Cerca, Carretó | `dish`, `quantity` / `quantityChange` |
| `RestaurantCard` | Imatge, nom, cuina, `RestaurantMeta`, estat «Tancat» | Home, Cerca | `restaurant` |
| `OrderSummary` | Nombre de plats i total amb `PriceTag` | Peu de la Carta, Carretó | `itemCount`, `total` |

## Plantilles i pàgines

| Plantilla | Pàgines que la fan servir |
| --- | --- |
| Llista amb capçalera d'imatge i peu fix | Carta, Detall de plat |
| Llista amb cercador i filtres | Home, Cerca |

## Ordre de construcció

1. `PriceTag` (dia 4).
2. `QuantityStepper` i `DishCard` (dia 5).
3. Estats, animacions i documentació de tots (dia 6).
