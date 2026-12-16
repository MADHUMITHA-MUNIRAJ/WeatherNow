
// =====================================
// LOCAL STORAGE HELPERS
// =====================================

function readArray(key) {
    try {
        const value = JSON.parse(localStorage.getItem(key) || "[]");

        return Array.isArray(value)
            ? value.filter(
                item => item && typeof item.name === "string"
            )
            : [];
    } catch (error) {
        return [];
    }
}

// =====================================
// GET FAVOURITES
// =====================================

function getFavourites() {
    return readArray("favourites");
}

// =====================================
// SAVE FAVOURITE
// =====================================

function saveFavourite(city) {
    if (!city || typeof city.name !== "string") {
        return;
    }

    const favourites = getFavourites();

    const exists = favourites.some(
        item => item.name.toLowerCase() === city.name.toLowerCase()
    );

    if (!exists) {
        favourites.push(city);

        localStorage.setItem(
            "favourites",
            JSON.stringify(favourites)
        );
    }
}

// =====================================
// REMOVE FAVOURITE
// =====================================

function removeFavourite(cityName) {
    const favourites = getFavourites().filter(
        city => city.name.toLowerCase() !== cityName.toLowerCase()
    );

    localStorage.setItem(
        "favourites",
        JSON.stringify(favourites)
    );
}

// =====================================
// GET SEARCH HISTORY
// =====================================

function getSearchHistory() {
    return readArray("searchHistory");
}

// =====================================
// SAVE SEARCH HISTORY
// =====================================

function saveSearchHistory(city) {
    if (!city || typeof city.name !== "string") {
        return;
    }

    let history = getSearchHistory().filter(
        item => item.name.toLowerCase() !== city.name.toLowerCase()
    );

    history.unshift(city);

    localStorage.setItem(
        "searchHistory",
        JSON.stringify(history.slice(0, 5))
    );
}
