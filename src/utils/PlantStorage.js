// This Javascript is the local storage script for the data inserted
const STORAGE_KEY = "Spirits of the Plants";

// Retrieves the data for added plants from local storage alongside giving the name from the KEY
// also if the data gets corrupted or lost it will give an error using the catch function
export function getPlantsData() {
    try {
        const storedPlantsData = localStorage.getItem(STORAGE_KEY);

        if (!storedPlantsData) {
            return [];
        }

        return JSON.parse(storedPlantsData);
    } catch (missingPlants) {
        console.error("Error Loading your plants, no more sun :( ):", missingPlants);

        return [];
    }
}

export function savePlantsData(savedPlants) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(savedPlants));
    } catch (missingPlants) {
        console.error("Error saving your plants sorry :( ):", missingPlants);
    }
}

// Use this to force a corruption inside localstorage (put it inside console)
// Spirits is just STORAGE_KEY's name
// localStorage.setItem("Spirits of the Plants", "Ha ha, you just got CORRUPTED brother");
// Use this to clear the localstorage
// localStorage.removeItem("Spirits of the Plants");
