const mongoose = require("mongoose");
require("colors");

const connectDB = async () => {

  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log(" DATABASE CONNECTED ".bgGreen.black);
  } catch (error) {
    console.log(" DATABASE FAILED ".bgRed.white);
    console.log(error.message);
    process.exit(1);

  }

};

module.exports = connectDB;
