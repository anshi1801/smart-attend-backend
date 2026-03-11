const express = require("express")
const cors = require("cors")
const mongoose = require("mongoose")
require("dotenv").config()

const app = express()

// Enable CORS
app.use(cors())

// Enable JSON parsing
app.use(express.json())

// MongoDB connection
//mongoose.connect(process.env.MONGO_URI)
//.then(()=>{
//console.log("MongoDB Connected")
//})
//.catch((error)=>{
//console.log(error)
//})

// Test API
app.get("/api/test",(req,res)=>{
res.json({message:"Server working"})
})

const PORT = process.env.PORT || 5000

app.listen(PORT,()=>{
console.log("Server running on port",PORT)
})