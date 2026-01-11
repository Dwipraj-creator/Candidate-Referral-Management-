const mongoose = require("mongoose")

const connectToDb = async()=>{
    try {
        console.log("Connecting with URL:" , process.env.MONGODB_ATLAS)
        await mongoose.connect(process.env.MONGODB_ATLAS)

        console.log("Mongodb connect successfully")
    } catch (error) {
        console.log("MongoDb connection error",error)
    }
}

module.exports = connectToDb