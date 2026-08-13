import { Link } from "react-router";
import LocalFloristIcon from "@mui/icons-material/LocalFlorist";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import YardIcon from "@mui/icons-material/Yard";
function PlantNavbar() {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-success">
            <div className="container-fluid">
                <Link to="/" className="nav-link d-flex align-items-end gap-2">
                    <span className="navbar-brand mb-0 h1">
                        <YardIcon /> Your Plant Care Companion
                    </span>
                </Link>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav">
                        <li className="nav-item">
                            <Link to="/" className="nav-link d-flex align-items-end gap-2">
                                <LocalFloristIcon />
                                <span>Plants</span>
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link to="/schedule" className="nav-link d-flex align-items-center gap-2">
                                <CalendarMonthIcon />
                                Schedule
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default PlantNavbar;
