//hämtar in modellen 
const Trip = require("../models/trip.model");

//här gör vi funktioner för GET och POST och export på varje så man kan hämta in dom separat
exports.getAllTrips = async (request, h) => {
    //asynkron arrowfunktion iom att vi gör ett asynkront anrop 
    try {
        return await Trip.find(); //Trip är modellen.find för att hitta alla
    } catch (error) {
        return h.response("There was an error" + error).code(500);
    }
}