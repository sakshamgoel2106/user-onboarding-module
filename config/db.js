//conncetion file of mongodb

import mongoose from "mongoose";

const connectDB = async() => {
    try{
        const connections = await mongoose.connect(process.env.MongoDB_Url);
        console.log(`MongoDB Connected: ${connections.connection.host}`);
    }catch(error){
        console.error(`\n mongo connection error ${error}`);
        process.exit(1);
    }
}

export default connectDB;
