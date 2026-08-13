import { BrowserRouter as Router, Routes, Route } from "react-router";
import HomePage from "./pages/HomePlantPage";
import EditPlantData from "./pages/EditPlantData";
import ViewPlantDetail from "./pages/ViewPlantsDetails";
import PlantSchedule from "./pages/PlantSchedule";
import PlantNavbar from "./components/PlantNavbar";

function App() {
    return (
        <>
            <Router>
                <PlantNavbar />
                {/* Links to other files that are used for displaying data */}
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/plant/:id" element={<ViewPlantDetail />} />
                    <Route path="/edit/:id" element={<EditPlantData />} />
                    <Route path="/schedule" element={<PlantSchedule />} />
                </Routes>
            </Router>
        </>
    );
}

export default App;
