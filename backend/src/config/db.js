const mongoose = require("mongoose")

const connectToDb = async()=>{
    try {
        console.log("Connecting with URL:" , process.env.MONGODB)
        await mongoose.connect(process.env.MONGODB)

        console.log("Mongodb connect successfully")
    } catch (error) {
        console.log("MongoDb connection error",error)
    }
}

module.exports = connectToDb