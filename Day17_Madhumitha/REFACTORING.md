# Question 7 – Code Refactoring

## Project
WeatherNow – Weather Forecast Application

## 1. Before Refactoring

The Favourite Cities and Search History functions contained repeated filtering logic.

Both functions used:
- `toLowerCase()`
- `trim()`
- `filter()`
- `includes()`

## 2. After Refactoring

Created one reusable function:

```javascript
function filterCitiesByName(cities, searchText) {
    const filterText = searchText.toLowerCase().trim();

    return cities.filter(city =>
        city &&
        typeof city.name === "string" &&
        city.name.toLowerCase().includes(filterText)
    );
}
```

Used the function in both places:

```javascript
const filteredFavourites = filterCitiesByName(
    favourites,
    favouriteFilter.value
);

const filteredHistory = filterCitiesByName(
    history,
    historyFilter.value
);
```

## 3. Benefits

- Avoided repeated code.
- Improved code readability.
- Made the filtering logic reusable.
- Easier to maintain and update.

## 4. Testing

- Tested Favourite Cities filtering.
- Tested Search History filtering.
- Confirmed both features work correctly.
- Checked the browser Console for errors.

**Result:**

 Refactoring completed successfully.