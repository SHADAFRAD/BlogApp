const mongoose = require("mongoose");
const uri = "mongodb+srv://Shad:shad@shad.y2ewbvk.mongodb.net/?appName=SHAD";

console.log("Attempting to connect to MongoDB with lowercase 'shad'...");
mongoose.connect(uri)
    .then(() => {
        console.log("SUCCESS: Connected to DB");
        process.exit(0);
    })
    .catch((error) => {
        console.error("FAILURE: Could not connect to DB");
        console.error(error);
        process.exit(1);
    });
