'use strict';
//requires på npm paket
const Hapi = require('@hapi/hapi');
const mongoose = require("mongoose");
require("dotenv").config();

//skapar servervariabel
const init = async () => {
    const server = Hapi.server({
        port: 5000,
        host: 'localhost', //kan behöva ändras till 0.0.0.0
    });

    //Connect to Mongodb
    mongoose.connect(process.env.DATABASE).then(() => {
        console.log("Connected to MongoDb");
    }).catch((error) => {
        console.error("Error connecting to database: " + error);
    });

    //inkluderar route
    require("./routes/trip.route")(server); // skickar med servervariabel fr högre upp till route

 
    //startar servern
    await server.start();
    console.log('Server running on %s', server.info.uri);
};

//blir ngt fel så skrivs fel ut och exit
process.on('unhandledRejection', (err) => {
    console.log(err);
    process.exit(1);
});

init(); //kör initfunktion som skapats högre upp 