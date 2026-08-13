import { getPlantsData } from "../utils/plantstorage";
import DisplayPlantSchedule from "../components/DisplayPlantSchedule";
import { DaysUntilWater } from "../utils/PlantWaterDates";
import { Link } from "react-router";
import Stack from "@mui/material/Stack";

function PlantSchedule() {
    const plants = getPlantsData();

    return (
        <div>
            <h1 className="text-center">Water Schedule</h1>
            <h5 className="text-center">Please remember to water them, they're also living beings</h5>
            <div className="card-body">
                <Stack direction="row" spacing={2}>
                    {plants.length === 0 ? <p>No plants have been added yet.</p> : plants.map((plant) => <DisplayPlantSchedule key={plant.id} plant={plant} days={DaysUntilWater(plant.last_watered_date, plant.water_frequency)} />)}
                </Stack>
            </div>
            <Link to={`/`} className="btn btn-primary mt-3">
                Go Home
            </Link>
        </div>
    );
}

export default PlantSchedule;
