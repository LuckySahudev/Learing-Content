require("dotenv").config();
const express = require('express')
const server = express();
const Router = require('./src/routes/route')

require("./src/config/db");

// middle ware 
server.use(express.json());
server.use('/',Router)





server.listen(8000,()=>{
  console.log("Server is live.");
})