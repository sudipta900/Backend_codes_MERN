const app = require("./src/app.js")
const connectDB = require("./src/db/db.js")



connectDB()

app.listen(3000, ()=>{
  console.log("server started at port no 3000, click the link to access, http://localhost:3000/") 
})