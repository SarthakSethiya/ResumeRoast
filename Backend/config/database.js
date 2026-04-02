const mongoose= require("mongoose")

async function connectToDB() {
    try{
        await mongoose.connect(process.env.MONGO_URI)  //Function to connect with DB in env file's MONGO-URI\
        console.log("Connected to DB")
    }
    catch(err){
        console.log(err);
    }
}

module.exports= connectToDB