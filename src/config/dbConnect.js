// import mongoose from "mongoose";

// const dbConnect = async () => {
//   try {
//     const mongooseDbConnection = await mongoose.connect("mongodb+srv://2fa-web:kavi123@2fa-web.ano3v7x.mongodb.net/?retryWrites=true&w=majority&appName=2fa-web");
//     console.log(`✅ Database connected: ${mongooseDbConnection.connection.host}`);
//   } catch (error) {
//     console.log(`❌ Database connection failed: ${error}`);
//     process.exit(1);
//   }
// };

// export default dbConnect;
// config/dbConnect.js
import mongoose from "mongoose";

const dbConnect = async () => {
  try {
    // ✅ Debug the Mongo URI
    console.log("🔐 MONGO URI:", process.env.CONNECTION_STRING); // REMOVE after testing!

    const mongooseDbConnection = await mongoose.connect(process.env.CONNECTION_STRING);
    console.log(`✅ Database connected: ${mongooseDbConnection.connection.host}`);
  } catch (error) {
    console.log(`❌ Database connection failed: ${error}`);
    process.exit(1);
  }
};

export default dbConnect;
