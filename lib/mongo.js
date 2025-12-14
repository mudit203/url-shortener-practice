import mongoose from 'mongoose';
 

if(!global.mongoose){
    global.mongoose={conn:null}
 }
 const cached=global.mongoose;
export const connectdb=async()=>{
    try {
        if(cached.conn){
            return cached.conn
        }
        if(!process.env.MONGO_URI){
            throw new Error('MONGO_URI is not defined in environment variables')
        }
        cached.conn=await mongoose.connect(process.env.MONGO_URI)
        console.log("MongoDb connected successfully")
        return cached.conn
    } catch (error) {
        console.error('MongoDB connection error:', error)
        throw error; // Re-throw so calling code knows connection failed
    }
}

