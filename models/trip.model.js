const mongoose = require("mongoose");

//Skapa schema för Message
const tripSchema = new mongoose.Schema({
    country: {
        type: String,
        required: [true, "Du måste ange land"]
    },
    city: {
        type: String,
        required: [true, "Du måste ange stad"]
    },
    countrycode: {
        type: Number,
        required: [true, "Du måste ange landskod"]
    },
    visited: {
        type: Boolean,
        required: [true, "Du måste ange om du besökt staden eller ej"]
    },
    created_at: {
        type: Date,
        default: Date.now // får en datumstämpel
    }

});

//registrerar som modell
    const Trip = mongoose.model("Trip", tripSchema);

    //för att kunna exportera
    module.exports = Trip; 