const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const dotenv = require('dotenv')
dotenv.config();
const app = express();
app.use(cors())

app.listen(process.env.PORT,()=>{
    console.log("Server is the running on the prot number 5000");
    
})