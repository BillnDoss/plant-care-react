import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { getPlantsData, savePlantsData } from "../utils/plantstorage";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import "../assets/editplantdesign.css";

function EditPlantData() {
    const { id } = useParams();
    const navigate = useNavigate();
    const plants = getPlantsData();
    const ogPlants = plants.find((plant) => plant.id == id);

    const [plant, setPlant] = useState({
        species_name: ogPlants.species_name,
        nickname: ogPlants.nickname,
        location: ogPlants.location,
        water_frequency: ogPlants.water_frequency,
        last_watered_date: ogPlants.last_watered_date,
        care_notes: ogPlants.care_notes,
    });

    function handleSubmit(e) {
        e.preventDefault();

        if (!plant.species_name) {
            alert("Plant Species name is required! Otherwise how will you know what plant it is...");
            return;
        }

        if (plant.water_frequency <= 0) {
            alert("Do you want your plant to wither away?! Set a POSITIVE Water Frequency!");
            return;
        }
        // Combines both old and new plant data
        const updatedPlants = plants.map((newPlant) => {
            if (newPlant.id == id) {
                return {
                    ...newPlant,
                    ...plant,
                    water_frequency: Number(plant.water_frequency),
                };
            }
            return newPlant;
        });

        savePlantsData(updatedPlants);
        navigate(`/plant/${id}`);
    }

    return (
        <div className="card">
            <div className="auth-header">
                <h1 className="h4 mb-1">Edit Plant Details</h1>
                <p className="mb-0 opacity-75">Update your plant information</p>
            </div>

            <div className="card p-4">
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label htmlFor="Plant Species Name" className="form-label">
                            Species Name
                        </label>
                        <input type="text" className="form-control" value={plant.species_name} onChange={(e) => setPlant({ ...plant, species_name: e.target.value })} required />
                    </div>

                    <div className="mb-3">
                        <label htmlFor="Plant Nickname" className="form-label">
                            Nickname
                        </label>
                        <input type="text" className="form-control" value={plant.nickname} onChange={(e) => setPlant({ ...plant, nickname: e.target.value })} />
                    </div>

                    <div className="mb-3">
                        <label htmlFor="location" className="form-label">
                            Location
                        </label>
                        <input type="text" className="form-control" value={plant.location} onChange={(e) => setPlant({ ...plant, location: e.target.value })} />
                    </div>

                    <div className="mb-3">
                        <label htmlFor="Water Frequency" className="form-label">
                            Water Frequency
                        </label>
                        <input type="number" className="form-control" value={plant.water_frequency} onChange={(e) => setPlant({ ...plant, water_frequency: e.target.value })} required />
                    </div>

                    <div className="mb-3">
                        <label htmlFor="Last Date Watered" className="form-label">
                            Last Watered Date
                        </label>
                        <input type="date" className="form-control" value={plant.last_watered_date} onChange={(e) => setPlant({ ...plant, last_watered_date: e.target.value })} />
                    </div>

                    <div className="mb-3">
                        <label htmlFor="Plant Notes" className="form-label">
                            Care Notes
                        </label>
                        <input type="text" className="form-control" value={plant.care_notes} onChange={(e) => setPlant({ ...plant, care_notes: e.target.value })} />
                    </div>

                    <div className="d-grid">
                        <button type="submit" className="btn btn-primary">
                            <BookmarkIcon />
                            Save Changes
                        </button>
                    </div>
                </form>
            </div>
            <div className="d-flex justify-content-between align-items-center gap-3 mx-auto pt-3">
                <button type="button" className="btn btn-success" onClick={() => navigate(`/plant/${id}`)}>
                    <ArrowBackIcon />
                    Go back to plant
                </button>
            </div>
        </div>
    );
}

export default EditPlantData;
