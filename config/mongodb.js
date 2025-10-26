import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    // when connected successfully
    mongoose.connection.on('connected', () => console.log("✅ Database Connected"));

    // Connect using your MongoDB connection string
    await mongoose.connect(`${process.env.MONGODB_URL}/mern-auth`);
  } catch (err) {
    console.error("❌ Database Connection Failed:", err.message);
  }
};

export default connectDB;
