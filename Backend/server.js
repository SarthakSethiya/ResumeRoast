require("dotenv").config() //Requiring the info through .env file
const app= require("./src/app")
const connectToDB= require("./config/database")
//const = require("./src/services/ai.service")
connectToDB()

app.listen(3000, () => {
    console.log("server is running on port 3000");
})