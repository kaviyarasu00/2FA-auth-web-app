// // import express, { json, urlencoded } from "express";
// // import session from "express-session";
// // import passport from "passport";
// // import dotenv from "dotenv";
// // import cors from "cors";
// // import mongoose from 'mongoose';
// // import dbConnect from "./config/dbConnect.js";
// import express, { json, urlencoded } from "express";
// import session from "express-session";
// import passport from "passport";
// import dotenv from "dotenv";
// import cors from "cors";
// // src/index.js // This is REQUIRED or "local" strategy won't exist
// import dbConnect from "./config/dbConnect.js";
// import authRoutes from "./routs/authRoutes.js";
// import "./config/passportConfig.js";

// // Load environment variables
// dotenv.config();
// dbConnect();
// const app = express();
// await dbConnect(); 

//   console.log("✅ MongoDB connected successfully!");
// // Middlewares
// const corsOption ={
//     origin:["http://loclahost:3001"],
//     Credential:true,
// };

// app.use("/api/auth",authRoutes)
// app.use(json({ limit: "100mb" }));
// app.use(urlencoded({ limit:"100mb",extended:true }));
// app.use(cors(corsOption));
// app.use(
//   session({
//   secret: process.env.SESSION_SECRET || "secret",
//   resave: false,
//   saveUninitialized: false,
//   cookie:{
//     maxAge: 60000 *60,
//   }
// })
// );

// app.use(passport.initialize());
// app.use(passport.session());

// // Routes (Add here if needed)

// // Start the server
// const PORT = process.env.PORT || 7002;
// app.listen(PORT, () => {
//   console.log(`✅ Server is running on port ${PORT}`);
//   console.log("🚀 Server started...");
// });




import express, { json, urlencoded } from "express";
import session from "express-session";
import passport from "passport";
import dotenv from "dotenv";
import cors from "cors";
// src/index.js // This is REQUIRED or "local" strategy won't exist
import dbConnect from "./config/dbConnect.js";
import authRoutes from "./routs/authRoutes.js";
import "./config/passportConfig.js";

dotenv.config();
dbConnect();

const app = express();


// Connect to MongoDB
await dbConnect(); // 🔗 Important

// Middleware
const corsOption = {
  origin: ["http://localhost:3001"], // ✅ fixed typo
  credentials: true,
};

app.use(json({ limit: "100mb" }));
app.use(urlencoded({ extended: true, limit: "100mb" }));
app.use(cors(corsOption));

app.use(session({
  secret: process.env.SESSION_SECRET || "secret",
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 60 * 60 * 1000,
  },
}));

app.use(passport.initialize());
app.use(passport.session());

// Routes (add later)
app.use("/api/auth",authRoutes)



// listen app
const PORT = process.env.PORT || 7002;
app.listen(PORT, () => {
  console.log(`✅ Server is running on port ${PORT}`);
  console.log("🚀 Server started...");
});

