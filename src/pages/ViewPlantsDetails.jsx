import { getPlantsData, savePlantsData } from "../utils/plantstorage";
import { Navigate, useParams, Link, useNavigate } from "react-router";

function PlantDetails() {
    // making the id a Param so it can be used inside the function and const
    const { id } = useParams();
    const navigate = useNavigate();
    let plants = getPlantsData();
    let currentPlant = plants.find((p) => p.id == id);
    // Displays this heading if the user decides to go back to the deleted plant
    if (!currentPlant) {
        return <h2>You don't own this plant anymore</h2>;
    }

    // Water The Plant function
    function TimetoDrinkWater() {
        // new Date() first gets the current date, and toISOString converts it to Y-M-D exluding the time inside split as it sets to 0
        const today = new Date().toISOString().split("T")[0];

        const plantWatered = plants.map((p) => {
            if (p.id == id) {
                return {
                    ...p,

                    last_watered_date: today,
                };
            }

            return p;
        });

        savePlantsData(plantWatered);

        // refreshes the entire webpage without needing to press the button on the searchbar
        window.location.reload();
    }

    // This function removes the plant that has the specified id and saves the data and redirects you back to the homepage
    function DeletePlant() {
        const deletedPlant = plants.filter((p) => p.id != id);
        savePlantsData(deletedPlant);
        navigate("/");
    }
    return (
        <div className="col-md-6 col-sm-3">
            <div className="card">
                <div className="card-body">
                    <h1>Plant Species: {currentPlant.species_name}</h1>
                    <p>
                        Plant Nickname: <strong>{currentPlant.nickname}</strong>
                    </p>
                    <p>
                        Current Location: <strong>{currentPlant.location}</strong>
                    </p>
                    <p>
                        Extra Notes: <em>{currentPlant.care_notes}</em>
                    </p>
                    <p>
                        Last Date Watered: <strong>{currentPlant.last_watered_date}</strong>
                    </p>
                    <button onClick={TimetoDrinkWater} className="btn btn-primary">
                        Water Plant
                    </button>
                    <Link to={`/edit/${id}`}>
                        <button className="btn btn-secondary m-1">Edit</button>
                    </Link>
                    <button onClick={DeletePlant} className="btn btn-danger">
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
}

export default PlantDetails;
