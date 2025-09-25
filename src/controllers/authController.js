// import bcrypt from "bcryptjs";
// import User from "../models/user.js";
// export const register =async(req, res)=>{
//     try {
//       const{username,password}=req.body;
//       const hashedPassword =await bcrypt.hash(password,10);
//       const newUser =new User({
//         usernamename,
//         password:hashedPassword,
//         isMfaActive:false,
//       });
//       console.log("New User :",newUser);
//       await newUser.save();
//       res.status(201).json({message:"user register sucessfully"});
//     } catch (error) {
//         res.status(500).json({error:"Error registering user",message:error})
//     }
// };
// export const login =async(req, res)=>{};
// export const authStates =async(req, res)=>{};
// export const logout =async(req, res)=>{};
// export const setup2FA =async(req, res)=>{};
// export const verify2FA =async(req, res)=>{};
// export const reset2FA =async(req, res)=>{};

// import bcrypt from "bcryptjs";
// import User from "../models/user.js";
// import { request } from "express";

// export const register = async (req, res) => {
//   try {
//     const { username, password } = req.body;

//     // Optional: basic validation
//     if (!username || !password) {
//       return res.status(400).json({ error: "Username and password are required" });
//     }

//     const hashedPassword = await bcrypt.hash(password, 10);

//     const newUser = new User({
//       username, // ✅ Fixed here
//       password: hashedPassword,
//       isMfaActive: false,
//     });

//     console.log("New User:", newUser);

//     await newUser.save();
//     res.status(201).json({ message: "User registered successfully" });
//   } catch (error) {
//     console.error("Registration error:", error); // Log actual error
//     res.status(500).json({ error: "Error registering user", message: error.message });
//   }
// };
// export const login =async(req, res)=>{
//     console.log("The authenticaticated user is : ",req.user);
//     res.status(200).json({
//         message:"User logged in sucessfull",
//         username:req.user.username,
//         isMfaActive:req.user.isMfaActive,
//     });
    
// };
// export const authStates =async(req, res)=>{};
// export const logout =async(req, res)=>{};
// export const setup2FA =async(req, res)=>{};
// export const verify2FA =async(req, res)=>{};
// export const reset2FA =async(req, res)=>{};


import bcrypt from "bcryptjs";
import speakeasy from "speakeasy";
import qrCode from "qrcode";
import jwt from "jsonwebtoken";
import User from "../models/user.js";


export const register = async (req, res) => {
  try {
    const { username, password } = req.body;

    // Basic validation
    if (!username || !password) {
      return res.status(400).json({ error: "Username and password are required" });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(409).json({ error: "Username already taken" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      username,
      password: hashedPassword,
      isMfaActive: false,
    });

    console.log("New User:", newUser);

    await newUser.save();
    res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({ error: "Error registering user", message: error.message });
  }
};
export const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    // Check if user exists
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(401).json({ error: "Invalid username or password" });
    }

    // Compare passwords
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: "Invalid username or password" });
    }

    // OPTIONAL: You can generate a JWT here if needed

    // Login success
    res.status(200).json({
      message: "Login successful",
      username: user.username,
      isMfaActive: user.isMfaActive,
    });

  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ error: "Internal server error", message: error.message });
  }
};



// Placeholder exports for other routes
export const authStates = async (req, res) => {
    if(req.user){
        res.status(200).json({
            message: "User logged in successfully",
            username: req.user.username,
            isMfaActive: req.user.isMfaActive,
         });
    }else{
        res.status(401).json({message:"Unauthorized user"});
    }
};
export const logout = async (req, res) => {
    if(!req.user) res.status(401).json({message:"Unauthorized user"});
    req.logout((err)=>{
      if(err){
        return next(err);
      }
      req.session.destroy((err)=>{
        if(err){
          return next(err);
        }

        res.clearCookie("connect.sid"); 
        res.status(200).json({message:"loggged out successfully"})
      });
    });
};
// export const logout = async (req, res) => {
//     if (!req.isAuthenticated || !req.isAuthenticated()) {
//       return res.status(401).json({ message: "Unauthorized user" });
//     }
  
//     req.logout((err) => {
//       if (err) {
//         return res.status(500).json({ message: "Error logging out", error: err.message });
//       }
//       res.status(200).json({ message: "Logout successfully" });
//     });
//   };
  
// export const setup2FA = async (req, res) => {
//   try {
//     console.log("the req.user is: ",req.user);
//     const user = req.user;
//     var secret = speakeasy.generateSecret();
//     console.log("the secret object is : ",secret);
//     user.twoFactorSecret = secret.base32;
//     user.isMfaActive = true;
//     await user.save();
//     const url = speakeasy.otpauthURL({
//       secret:secret.base32,
//       label:`${req.user.username},`,
//       issuer :"www.kavi.com",
//       encoding:"base32",
//     })
//     const qrImageUrl = await qrCode.toDataURL(url);
//     res.status(200).json({
//       secret:secret.base32,
//       qrCode:qrImageUrl,
//     })
//   } catch (error) {
//     res.status(500).json({ error: "Error setting up 2FA", message: error });
//   }
// };


export const setup2FA = async (req, res) => {
  try {
    console.log("the req.user is:", req.user);
    const user = req.user;

    if (!user) {
      return res.status(401).json({ error: "Unauthorized user" });
    }

    // Generate secret
    const secret = speakeasy.generateSecret();

    // Save secret to user
    user.twoFactorSecret = secret.base32;
    user.isMfaActive = true;
    await user.save();

    // Generate OTPAuth URL
    const url = speakeasy.otpauthURL({
      secret: secret.base32,
      label: `${user.username}`, // fixed comma
      issuer: "www.kavi.com",
      encoding: "base32",
    });

    // Generate QR code
    const qrImageUrl = await qrCode.toDataURL(url);

    // Respond with QR code and secret
    res.status(200).json({
      secret: secret.base32,
      qrCode: qrImageUrl,
    });
  } catch (error) {
    console.error("2FA setup error:", error);
    res.status(500).json({
      error: "Error setting up 2FA",
      message: error.message || error,
    });
  }
};

export const verify2FA = async (req, res) => {
  const {token}= req.body;
  const user = req.user;

  const verified = speakeasy.totp.verify({
    secret: user.twoFactorSecret,     
    encoding:"base32",
    token,
  });
  if(verified){
    const jwtToken =jwt.sign({username:user.username},process.env.JWT_SECRET,{
      expiresIn:"1hr"
    });
    res.status(200).json({message:"2FA sucessfull",token:jwtToken});
  }else{
    res.status(400).json({message:"invalied 2FA token"});
  }
};
export const reset2FA = async (req, res) => {
  try {
    const user =req.user;
    user.twoFactorSecret = "";
    user.isMfaActive =false;
    await user.save();
    res.status(200).json({message:"2FA reset suscessfull"});
  } catch (error) {
    res.status(500).json({error:"Error reseting 2FA",mesage:error});
  }
};
