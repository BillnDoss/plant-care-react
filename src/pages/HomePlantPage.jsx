// This is the main front Home Page for the Plant Care App
import { useState } from "react";
import { getPlantsData, savePlantsData } from "../utils/PlantStorage";
import PlantData from "../components/PlantData";
import DisplayPlantData from "../components/DisplayPlantData";
import { DaysUntilWater } from "../utils/PlantWaterDates";
import Stack from "@mui/material/Stack";
import PriorityHighIcon from "@mui/icons-material/PriorityHigh";

function HomePage(allThePlants) {
    // This retrieves the data from the local storage inside plantstorage.js
    const [plants, setPlants] = useState(getPlantsData());
    // Adds date data for the new plant
    function addNewPlant(newPlant) {
        const updatedPlants = [...plants, { ...newPlant, id: Date.now() }];
        setPlants(updatedPlants);
        savePlantsData(updatedPlants);
    }

    // Secondary Feature: Filter to show ONLY plants that require attention
    const [plantRequireWater, setShowPlantRequireWater] = useState(false);
    let allPlants = plants.filter((thirstyplant) => {
        // console.log(thirstyplant.species_name, DaysUntilWater(thirstyplant.lastDateWatered, thirstyplant.waterFrequency));
        if (!plantRequireWater) {
            return true;
        }

        return DaysUntilWater(thirstyplant.lastDateWatered, thirstyplant.waterFrequency) <= 0;
    });

    // May need help with why its not working (Starting working after changing to MUI button)
    // Secondary Feature: Sort Plants by name, location or days until their next water day
    const [sortType, setSortType] = useState("name");
    allPlants.sort((a, b) => {
        if (sortType === "name") {
            return a.species_name.localeCompare(b.species_name);
        }
        if (sortType === "location") {
            return a.location.localeCompare(b.location);
        }
        if (sortType === "waterDays") {
            // The error was because thristyplant didnt exist in this sort() but it exists ONLY in filter(), had to use a,b to sort it            DaysUntilWater(a.lastDateWatered, a.waterFrequency) <= 0;
            DaysUntilWater(b.lastDateWatered, b.waterFrequency) <= 0;
        }
        return 0;
    });
    return (
        <div>
            <h1>Add your Plants</h1>
            <PlantData addNewPlant={addNewPlant} />
            <hr />
            <button onClick={() => setShowPlantRequireWater(false)} className="btn btn-primary">
                Show All My Plants
            </button>
            <button onClick={() => setShowPlantRequireWater(true)} className="btn btn-danger">
                <PriorityHighIcon />
                Attention Needed
            </button>
            <div className="m-3">
                <h3>Sort By</h3>
                <select value={sortType} onChange={(e) => setSortType(e.target.value)}>
                    <option value="name">Name</option>
                    <option value="location">Location</option>
                    <option value="waterDays">When to Water</option>
                </select>
            </div>

            {/* Placing div row here to make the .map display in a horizontal row rather than vertical */}
            <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: "Wrap" }}>
                {/* If there are no plants, it will show the <p> tag, but if there is at least 1 plant it will use the map to display it */}
                {allPlants.length === 0 ? <p>No Plants Detected, Please add them.</p> : allPlants.map((plant) => <DisplayPlantData key={plant.id} plant={plant} allThePlants={allThePlants} />)}
            </Stack>
        </div>
    );
}

export default HomePage;
