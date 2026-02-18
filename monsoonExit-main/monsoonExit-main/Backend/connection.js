const mongoose = require("mongoose");
//Write missing code here
mongoose.connect(

  "mongodb+srv://Shad:shad@shad.y2ewbvk.mongodb.net/?appName=SHAD"
)
  .then(() => {
    console.log("Connected to DB");
  })
  .catch((error) => {
    console.log(error);
  });