//inkluderar controller
const tripController = require("../controllers/trip.controller");

//exporterar routes
module.exports = (server) => {//består av funktion som tar argumentet server , kmr sen inkluderas i serverfilen
    server.route([{
        method: "GET", 
        path: "/trips",
        handler: tripController.getAllTrips // kör funktionen som ligger i controller
    },
    {
        method: "POST",
        path: "/trips",
        handler: tripController.addTrip //anropar funktion i controller
    },
    {
        method: "DELETE",
        path: "/trips/{id}",
        handler: tripController.deleteTrip //anropar funktion i controller
    },
    {
        method: "GET",
        path: "/trips/{id}",
        handler: tripController.getOneTrip // kör funktionen som ligger i controller
    },
    {
        method: "PUT",
        path: "/trips/{id}",
        handler: tripController.updateTrip // kör funktionen som ligger i controller
    }

    ])

}

