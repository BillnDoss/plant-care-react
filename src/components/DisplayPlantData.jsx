// The name of the file is obvious for what this file does
import { Link } from "react-router";
import { DaysUntilWater } from "../utils/PlantWaterDates";
import VisibilityIcon from "@mui/icons-material/Visibility";

function DisplayPlantData({ plant }) {
    const waterDays = DaysUntilWater(plant.last_watered_date, plant.water_frequency);
    return (
        // Edits the card style for the plant data
        <div className="col-md-4 mb-4">
            <div className="card h-100">
                <div className="card-body">
                    <ul>
                        <h3>Plant Species: {plant.species_name}</h3>
                        <p>Plant Nickname: {plant.nickname} </p>
                        <p>Current Location: {plant.location} </p>
                        <p>
                            When to water: <strong>{waterDays <= 0 ? "Today!" : `In ${waterDays} days`} </strong>
                        </p>
                        <Link to={`/plant/${plant.id}`} className="btn btn-info">
                            <VisibilityIcon />
                            View Details
                        </Link>
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default DisplayPlantData;
