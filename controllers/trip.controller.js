//hämtar in modellen 
const Trip = require("../models/trip.model");
//hämtar in joi
const Joi = require('joi');

//här gör vi funktioner för GET och POST och export på varje så man kan hämta in dom separat
exports.getAllTrips = async (request, h) => {
    //asynkron arrowfunktion iom att vi gör ett asynkront anrop 
    try {
        return await Trip.find(); //Trip är modellen.find för att hitta alla
    } catch (error) {
        return h.response("There was an error" + error).code(500);
    }
}

exports.addTrip = async (request, h) => {

    // Valideringsschema med Joi
    const tripValidation = Joi.object({
        country: Joi.string()
            .trim()
            .min(2)
            .required()
            .messages({
                'string.empty': 'Du måste ange land',
                'any.required': 'Du måste ange land',
                'string.min': 'Land måste innehålla minst 2 tecken'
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

        landskod: Joi.number()
            .integer()
            .min(1)
            .required()
            .messages({
                'number.base': 'Landskod måste vara ett nummer',
                'number.integer': 'Landskod måste vara ett heltal',
                'number.min': 'Landskod måste vara större än 0',
                'any.required': 'Du måste ange landskod'
            }),

        visited: Joi.boolean()
            .required()
            .messages({
                'boolean.base': 'Visited måste vara true eller false',
                'any.required': 'Du måste ange om du besökt staden eller ej'
            }),

        created_at: Joi.date()
            .optional()
    });

    try {

        // Validera inkommande data
        const { error, value } = tripValidation.validate(request.payload);

        if (error) {
            return h.response({
                message: 'Valideringen misslyckades',
                error: error.details[0].message
            }).code(400);
        }

        // Skapa och spara nytt dokument
        const trip = new Trip(value);

        return await trip.save();

    } catch (error) {
        return h.response({
            message: 'There was an error',
            error: error.message
        }).code(500);
    }
};

exports.deleteTrip = async (request, h) =>{
    try {
        const id = request.params.id;

        const result = await Trip.deleteOne({ _id: id });

        if (result.deletedCount === 0) {
            return h.response("Resan hittades inte").code(404);
        }

        return "Resan har tagits bort!";
        
    }catch(error){
        return h.response("There was an error" + error).code(500);
    }
}