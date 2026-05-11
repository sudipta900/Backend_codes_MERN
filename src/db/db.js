const mongoose = require("mongoose")


async function connectDB() {
  
  await mongoose.connect("mongodb+srv://yt:DFEDtn7VcWkHZvEu@yt-complete-backend.pgqfz4l.mongodb.net/halley")

  console.log("connected to DB")

}

module.exports = connectDB