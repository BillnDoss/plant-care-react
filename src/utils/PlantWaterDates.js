export function DaysUntilWater(lastDateWatered, waterFrequency) {
    // Still need this to check if waterfrequency and dates are given as undefined or not
    //  console.log("lastDateWatered:", lastDateWatered);
    // console.log("waterFrequency:", waterFrequency);
    const lastTime = new Date(lastDateWatered);

    const nextTime = new Date(lastTime);
    nextTime.setDate(lastTime.getDate() + Number(waterFrequency));

    const today = new Date();

    // Sets the time saved inside the dates to 0, so that it wont sort by time instead of date for the sort function
    today.setHours(0, 0, 0, 0);
    nextTime.setHours(0, 0, 0, 0);

    return Math.ceil((nextTime - today) / (1000 * 60 * 60 * 24));
}
