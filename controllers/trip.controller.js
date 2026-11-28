//hämtar in modellen 
const Trip = require("../models/trip.model");
//hämtar in joi
const Joi = require('joi');
//importerar mongoose
const mongoose = require('mongoose');

//här gör vi funktioner för GET och POST och export på varje så man kan hämta in dom separat
exports.getAllTrips = async (request, h) => {
    //asynkron arrowfunktion iom att vi gör ett asynkront anrop 
    try {
        return await Trip.find(); //Trip är modellen.find för att hitta alla
    } catch (error) {
        return h.response("There was an error" + error).code(500);
    }
}

//lägger till en resa
exports.addTrip = async (request, h) => {

    // Valideringsschema med Joi
    const tripValidation = Joi.object({
        country: Joi.string()
            .trim()
            .min(2) //minst 2 tecken
            .required()
            .messages({
                'string.empty': 'Du måste ange land', //om tom
                'any.required': 'Du måste ange land', // den är required
                'string.min': 'Land måste innehålla minst 2 tecken' //om mindre än 2 tecken
            }),

        city: Joi.string()
            .trim()
            .min(2)
            .required()
            .messages({
                'string.empty': 'Du måste ange stad',
                'any.required': 'Du måste ange stad',
                'string.min': 'Stad måste innehålla minst 2 tecken'
            }),

        countrycode: Joi.number()
            .integer() //ska vara integer
            .min(1)
            .required()
            .messages({
                'number.base': 'Landskod måste vara ett nummer', // om landskod tex är string eller annat
                'number.integer': 'Landskod måste vara ett heltal', // om landskod tex är decimaltal
                'number.min': 'Landskod måste vara större än 0', //om landskod för kort
                'any.required': 'Du måste ange landskod' 
            }),

        visited: Joi.boolean()
            .required()
            .messages({
                'boolean.base': 'Visited måste vara true eller false', //om annat än boolean
                'any.required': 'Du måste ange om du besökt staden eller ej'
            }),

        created_at: Joi.date()
            .optional() //denna är optional så behöver ej skickas med
    });

    try {

        // Validera inkommande data
        const { error, value } = tripValidation.validate(request.payload);

        // om fel hittas - skriv ut meddelande
        if (error) {
            return h.response({
                message: 'Valideringen misslyckades',
                error: error.details[0].message
            }).code(400);
        }

        // Om allt gått bra - Skapa och spara nytt dokument
        const trip = new Trip(value);

        return await trip.save();

    } catch (error) {
        return h.response({
            message: 'There was an error',
            error: error.message
        }).code(500);
    }
};

//Ta bort resa med visst id
exports.deleteTrip = async (request, h) =>{
    try {
        //lagrar id
        const id = request.params.id;

        //tar bort Trip med id som skickats med
        const result = await Trip.deleteOne({ _id: id });

        //Om resultatet är 0 - skriv ut meddelande
        if (result.deletedCount === 0) {
            return h.response("Resan hittades inte").code(404);
        }

        //Skriv ut meddelande om allt gått bra
        return "Resan har tagits bort!";

    }catch(error){
        return h.response("There was an error" + error).code(500);
    }
}

//Ta bort resa med visst id
exports.getOneTrip = async (request, h) => {
    try{
        //lagrar id som skickats med
        const id = request.params.id;
        
        //Kollar om id är giltigt 
         if (!mongoose.Types.ObjectId.isValid(id)) {
            return h.response("Ogiltigt ID").code(400);
        }

        //hitta Trip med id som skickats med
        const result = await Trip.find({_id: id});

        //Om resultatet som skickats är tomt - skriv ut felmeddelande - not found
        if (result.length === 0) {
            return h.response("Resan hittades inte").code(404);
        }

        //returnera resultat
        return result;

    }catch(error){
        return h.response("There was an error :" + error).code(500);
    }
}

//uppdatera resa med specifikt id
exports.updateTrip = async (request, h) =>{

    // Valideringsschema med Joi
    const tripValidation = Joi.object({
        country: Joi.string()
            .trim()
            .min(2) //minst 2 tecken
            .required()
            .messages({
                'string.empty': 'Du måste ange land', //om tom
                'any.required': 'Du måste ange land', // den är required
                'string.min': 'Land måste innehålla minst 2 tecken' //om mindre än 2 tecken
            }),

        city: Joi.string()
            .trim()
            .min(2)
            .required()
            .messages({
                'string.empty': 'Du måste ange stad',
                'any.required': 'Du måste ange stad',
                'string.min': 'Stad måste innehålla minst 2 tecken'
            }),

        countrycode: Joi.number()
            .integer() //ska vara integer
            .min(1)
            .required()
            .messages({
                'number.base': 'Landskod måste vara ett nummer', // om landskod tex är string eller annat
                'number.integer': 'Landskod måste vara ett heltal', // om landskod tex är decimaltal
                'number.min': 'Landskod måste vara större än 0', //om landskod för kort
                'any.required': 'Du måste ange landskod' 
            }),

        visited: Joi.boolean()
            .required()
            .messages({
                'boolean.base': 'Visited måste vara true eller false', //om annat än boolean
                'any.required': 'Du måste ange om du besökt staden eller ej'
            }),

        created_at: Joi.date()
            .optional() //denna är optional så behöver ej skickas med
    });

    try{
        //lagrar id som skickats med
        const id = request.params.id;

        // Validera inkommande data
        const { error, value } = tripValidation.validate(request.payload);

        // om fel hittas - skriv ut meddelande
        if (error) {
            return h.response({
                message: 'Valideringen misslyckades',
                error: error.details[0].message
            }).code(400);
        }
             
        //uppdatera resa
        const result = await Trip.updateOne(
                { _id: id },
                {
                    $set: { ...value } //value som validerats med joi
                }
            );

        //om id som skickades med inte stämmer
         if (result.matchedCount === 0) {
            return h.response("Resan hittades inte").code(404);
        }

        // om allt gått bra returnera meddelande och resultat
        return {
            message: "Resan har uppdaterats!",
            result: result
        };
        

    }catch(error){
        return h.response({
            message: 'There was an error',
            error: error.message
        }).code(500);
    }


}