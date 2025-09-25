// // import api from ./api
// import api from "./api";

// //this one for register
// export const register = async (username,password)=>{
//       return await api.post("/auth/register",{
//         username,
//         password,
//       });
// };

// // this is login
// export const loginUser = async (username,password)=>{
//     return await api.post("/auth/login",{
//       username,
//       password,
//     },
//     {
//         withCredentials:true,
//     });
// };

// // this is the authstates
// export const authStatus = async ()=>{
//     return await api.get("/auth/status",{
//         withCredentials:true,
//     });
// };


// //this is logout
// export const logoutUser = async ()=>{
//     return await api.post("/auth/logout",
//     {},
//     {
//     withCredentials:true,
//     });
// };



// // this is one for setup2fa
// export const setup2FA =  ()=>{
//     return  api.post("/auth/2fa/setup",
//     {},
//     {
//     withCredentials:true,
//     });
// };

// //this one for verify
// export const verify2FA = async (token)=>{
//     return await api.post("/auth/2fa/verify",
//     {token},
//     {
//     withCredentials:true,
//     });
// };

// //this is one for reset2FA
// export const reset2FA = async ()=>{
//     return await api.post("/auth/2fa/reset",
//     {},
//     {
//     withCredentials:true,
//     });
// };


import api from "./api";

// Register
export const register = async (username, password) => {
  return await api.post("/auth/register", { username, password });
};

// Login
export const loginUser = async (username, password) => {
  return await api.post("/auth/login", { username, password }, { withCredentials: true });
};

// Auth Status
export const authStatus = async () => {
  return await api.get("/auth/status", { withCredentials: true });
};

// Logout
export const logoutUser = async () => {
  return await api.post("/auth/logout", {}, { withCredentials: true });
};

// ✅ Setup 2FA (correct name)
export const setup2FA = () => {
  return api.post("/auth/2fa/setup", {}, { withCredentials: true });
};

// Verify 2FA
export const verify2FA = async (token) => {
  return await api.post("/auth/2fa/verify", { token }, { withCredentials: true });
};

// Reset 2FA
export const reset2FA = async () => {
  return await api.post("/auth/2fa/reset", {}, { withCredentials: true });
};

