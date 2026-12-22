import mongoose from "mongoose";

const  DB_NAME  = "DeepFake"

export const connectDB = async ()=>{

    try{
        const conn =await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`);
        console.log(`MongoDB Connected:${conn.connection.host}`);
        
    }catch(err){
        console.log("Error connecting to MongoDB",err);
        process.exit(1)//1 means failure
    }
}