// import mongoose from "mongoose";

// const connectDB = async () => {
//   await mongoose.connect("mongodb://127.0.0.1:27017/shoeshop");
//   console.log("✅ MongoDB Connected");
// };

// export default connectDB;
import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/stock");
    console.log("MongoDB Connected");
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
};

export default connectDB;

