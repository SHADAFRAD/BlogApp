const mongoose = require("mongoose");
const uri = "mongodb+srv://Shad:Shad@shad.y2ewbvk.mongodb.net/?appName=SHAD";

console.log("Attempting to connect to MongoDB...");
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
