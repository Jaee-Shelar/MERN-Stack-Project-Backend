// require('dotenv').config({path:'./env'})
import { app } from "./app.js";
import mongoose from 'mongoose'
import { DB_NAME } from './constants.js'
import dotenv from "dotenv";
import connectDB from './db/index.js';

dotenv.config({
  path: './.env'
});

connectDB()
  .then(() => {
    app.listen(process.env.PORT || 8000, () => {
      console.log(`Server is running at port :${process.env.PORT}`);

    })
  })
  .catch((error) => {
    console.log("MongoDB connection failed !!! ", error);

  })

/*
import express from "express"

const app=express()

dotenv.config();
 
( async()=>{
   try{
    await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)

    app.on("error",()=>{
        console.log("Error :",error);
        throw error 
        
    })

    app.listen(process.env.PORT,()=>{

    })

   }
   catch(error){
    console.log("Error: ",error);
    throw error;
   }
})();
*/

