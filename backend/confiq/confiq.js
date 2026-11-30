import mongoose from "mongoose";

const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_DB_URI);
    console.log("DB Connected successfully to server using Mongoose!");
  } catch (error) {
    console.log(error.message);
    throw error;
  }
};


export default connectDb;