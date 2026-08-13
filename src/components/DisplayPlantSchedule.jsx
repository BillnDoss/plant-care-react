import { Link } from "react-router";
function DisplayPlantSchedule({ plant, days }) {
    return (
        <div className="card">
            <div className="card-body">
                <h3>Plant Species: {plant.species_name}</h3>
                <p>When to water: {days < 0 ? `Overdue by ${Math.abs(days)} days` : days === 0  ? "Due Today" : `${days} days`}</p>
                <Link to={`/plant/${plant.id}`} className="btn btn-primary">
                    View Details
                </Link>
            </div>
        </div>
    );
}

export default DisplayPlantSchedule;
