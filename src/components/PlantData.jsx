import { useState } from "react";
import Snackbar from "@mui/material/Snackbar";
import SnackbarContent from "@mui/material/SnackbarContent";
import Alert from "@mui/material/Alert";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import AddIcon from "@mui/icons-material/Add";

// This file is for how the data is structured and the input boxes for the said data

function PlantData({ addNewPlant }) {
    // This is how the data will be structured when a new plant is added in
    const [plant, setPlant] = useState({
        species_name: "",
        nickname: "",
        location: "",
        water_frequency: "",
        last_watered_date: "",
        care_notes: "",
    });

    //  Sets the snackbaropen msg to false until the form submits
    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState("");

    // Forces input box to be blank after a button press changes anything inside the webpage
    function handleSubmit(e) {
        e.preventDefault();
        // If there is no species name given, it will give an alert
        // the return statement prevents the data from being added and displayed
        if (!plant.species_name) {
            alert("Plant Species name is required! Otherwise how will you know what plant it is...");
            return;
        }
        if (plant.water_frequency <= 0) {
            alert("Do you want your plant to wither away?! Set a POSITIVE Water Frequency!");
            return;
        }
        if (!plant.last_watered_date) {
            alert("Add a date please, Or do you have that much brain power to remember the last time you watered your plant.");
            return;
        }
        // Sets the message to include the plant's name and sets the snackbar to true after the plant is added
        setSnackbarMessage(`Plant: ${plant.nickname} has been added, Take good care of it!`);
        setSnackbarOpen(true);

        // Adds new water frequency data after adding a new plant
        addNewPlant({ ...plant, waterFrequency: Number(plant.water_frequency), lastDateWatered: plant.last_watered_date });
        setPlant({
            species_name: "",
            nickname: "",
            location: "",
            water_frequency: "",
            last_watered_date: "",
            care_notes: "",
        });
    }

    // Closes the Snackbar
    const handleSnackbarClose = (event, reason) => {
        if (reason === "clickaway") {
            return;
        }

        setSnackbarOpen(false);
    };

    return (
        <>
            {/* Calls the handlesubmit function  */}
            {/* Using Box as a alternative to just using form for MUI */}
            <Box
                component="form"
                onSubmit={handleSubmit}
                sx={{
                    display: "flex",
                    gap: 2,
                    alignItems: "center",
                    flexWrap: "wrap",
                }}
            >
                {/* Textfield instead of Input */}
                <TextField label="Species Name" value={plant.species_name} onChange={(e) => setPlant({ ...plant, species_name: e.target.value })} />
                <TextField label="Nickname" value={plant.nickname} onChange={(e) => setPlant({ ...plant, nickname: e.target.value })} />
                <TextField label="Location" value={plant.location} onChange={(e) => setPlant({ ...plant, location: e.target.value })} />
                <TextField type="number" label="Water Frequency" value={plant.water_frequency} onChange={(e) => setPlant({ ...plant, water_frequency: e.target.value })} />
                <TextField
                    type="date"
                    label="Last Watered"
                    value={plant.last_watered_date}
                    // This shrinks the Last Watered label to the top of the input box
                    slotProps={{
                        inputLabel: { shrink: true },
                    }}
                    onChange={(e) => setPlant({ ...plant, last_watered_date: e.target.value })}
                />
                <TextField label="Care Notes" value={plant.care_notes} onChange={(e) => setPlant({ ...plant, care_notes: e.target.value })} />
                <Button type="submit" variant="contained" color="success" startIcon={<AddIcon />}>
                    Add Plant
                </Button>
            </Box>
            <Snackbar
                open={snackbarOpen}
                autoHideDuration={3000}
                onClose={handleSnackbarClose}
                anchorOrigin={{
                    vertical: "bottom",
                    horizontal: "right",
                }}
            >
                <Alert onClose={handleSnackbarClose} severity="success" variant="filled" sx={{ width: "100%" }}>
                    {snackbarMessage}
                </Alert>
            </Snackbar>
        </>
    );
}

export default PlantData;
