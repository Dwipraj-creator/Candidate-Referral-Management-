require("dotenv").config()
const express = require("express");
const connectToDb = require("./src/config/db");
const userRouter = require("./src/routes/user.routes");
const cors = require("cors")
const PORT = process.env.PORT || 5000


const app = express();



app.use(express.json());
app.use(cors())
connectToDb()


app.use("/users",userRouter)

app.get("/",(req,res)=>{
    res.send("<h1>hello world</h1>")
})

app.use((req,res)=>{
    res.status(404).send("page not found")
})

app.listen(PORT,()=>{
    console.log(`This server is running on http://localhost:${PORT}`)
})

