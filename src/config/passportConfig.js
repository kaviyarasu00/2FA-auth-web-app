// import passport from "passport";
// import {Strategy as LocalStrategy} from "passport-local";
// import bcrypt from "bcryptjs";
// import User from "../models/user.js";

// passport.use(new LocalStrategy(
//     async(username, password, done)=> {
//         try {
//             const user =await User.findOne({username});
//             if(!user) return done(null,false,{message:"User not found"});

//             const isMatch = await bcrypt.compare(password,user.password);
//             if(isMatch) return done(null,user);
//             else return done(null,false,{message:"Incorrect password"})
//         } catch (error) {
//             return done(error);
//         }
      
//     }
//   ));
// import passport from "passport";
// import { Strategy as LocalStrategy } from "passport-local";
// import bcrypt from "bcryptjs";
// import User from "../models/user.js";

// passport.use(new LocalStrategy(
//   async (username, password, done) => {
//     try {
//       const user = await User.findOne({ username });
//       if (!user) return done(null, false, { message: "User not found" });

//       const isMatch = await bcrypt.compare(password, user.password);
//       if (!isMatch) return done(null, false, { message: "Incorrect password" });

//       return done(null, user);
//     } catch (error) {
//       return done(error);
//     }
//   }
// ));

// export default passport;
// src/config/passport.js
// import passport from "passport";
// import { Strategy as LocalStrategy } from "passport-local";
// import bcrypt from "bcryptjs";
// import User from "../models/user.js";

// passport.use(new LocalStrategy(
//   async (username, password, done) => {
//     try {
//       const user = await User.findOne({ username });
//       if (!user) return done(null, false, { message: "User not found" });

//       const isMatch = await bcrypt.compare(password, user.password);
//       if (!isMatch) return done(null, false, { message: "Incorrect password" });

//       return done(null, user);
//     } catch (error) {
//       return done(error);
//     }
//   }
// ));

// passport.serializeUser((user,done)=>{
//     console.log("we are inside serializeUser")
//     done(null,user._id);
// });
// passport.deserializeUser(async(_id,done)=>{
//     try {
//         console.log("we are inside deserializeUser")
//         const user = await User.findById(+id);
//         done(null,user)
//     } catch (error) {
//         done(error)
//     }
// });

import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import bcrypt from "bcryptjs";
import User from "../models/user.js";

// ✅ If you're using JSON body, explicitly set usernameField and passwordField
passport.use(new LocalStrategy(
  {
    usernameField: "username",  // required if using JSON input
    passwordField: "password",
  },
  async (username, password, done) => {
    try {
      console.log("🔐 Attempt login:", username);

      const user = await User.findOne({ username });
      if (!user) {
        console.log("❌ User not found");
        return done(null, false, { message: "User not found" });
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        console.log("❌ Incorrect password");
        return done(null, false, { message: "Incorrect password" });
      }

      console.log("✅ Login successful");
      return done(null, user);
    } catch (error) {
      console.error("🔥 Error in strategy:", error);
      return done(error);
    }
  }
));

// ✅ Serialize user
passport.serializeUser((user, done) => {
  console.log("✅ serializeUser:", user._id);
  done(null, user._id);
});

// ✅ Deserialize user (fix typo: `_id` not `+id`)
passport.deserializeUser(async (_id, done) => {
  try {
    console.log("✅ deserializeUser:", _id);
    const user = await User.findById(_id);
    done(null, user);
  } catch (error) {
    done(error);
  }
});

export default passport;

