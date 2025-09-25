// import {Children,  createContext , useContext, useEffect, useState } from "react";

// const SessionContext = createContext();


// export const useSession =()=>useContext(SessionContext);


// export const SessionProvider =({ children })=>{
//     const [isLoggedIn,setIsLoggedin] = useState(false);
//     const [loading,setLoading]=useState(true);
//     const[user, setUser] = useState(null);
     

//     useEffect(()=>{
//       const storedUser = JSON.parse(sessionStorage.getItem("user"));
//       console.log("the useEffect runs :" , storedUser);
//       if(storedUser){
//         setUser(storedUser);
//         setIsLoggedin(true);
//       }
//       setLoading(false);
//     },[]);



//     const login =(userData)=>{
//         setIsLoggedin(true);
//         setUser(userData);
//         sessionStorage.setItem("user",JSON.stringify(userData));
//     };

//     const logout =(data)=>{
//        if(data){
//         setIsLoggedin(false);
//         setUser(null);
//         sessionStorage.removeItem("user");
//        }
//     };

//     return (
//         <SessionContext.Provider value={{isLoggedIn,loading,user,login,logout}}>
//             {children}
//         </SessionContext.Provider>
//     )
// };




// src/context/SessionContext.jsx

// import { createContext, useContext, useEffect, useState } from "react";

// // Create the context
// const SessionContext = createContext();

// // Custom hook to access the context
// export const useSession = () => useContext(SessionContext);

// // Provider component
// export const SessionProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   const [loading, setLoading] = useState(true);

//   // On mount, check sessionStorage for existing user session
//   useEffect(() => {
//     const storedUser = JSON.parse(sessionStorage.getItem("user"));
//     console.log("SessionContext - useEffect runs, storedUser:", storedUser);
//     if (storedUser) {
//       setUser(storedUser);
//       setIsLoggedIn(true);
//     }
//     setLoading(false);
//   }, []);

//   // Login function - call this after successful authentication
//   const login = (userData) => {
//     console.log("SessionContext - login called with", userData);
//     setUser(userData);
//     setIsLoggedIn(true);
//     sessionStorage.setItem("user", JSON.stringify(userData));
//   };

//   // Logout function - clears session
//   const logout = () => {
//     console.log("SessionContext - logout called");
//     setUser(null);
//     setIsLoggedIn(false);
//     sessionStorage.removeItem("user");
//   };

//   return (
//     <SessionContext.Provider value={{ user, isLoggedIn, loading, login, logout }}>
//       {children}
//     </SessionContext.Provider>
//   );
// };






// src/context/SessionContext.jsx
import { createContext, useContext, useEffect, useState } from "react";

const SessionContext = createContext();

export const useSession = () => useContext(SessionContext);

export const SessionProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = JSON.parse(sessionStorage.getItem("user"));
    console.log("SessionContext - useEffect runs, storedUser:", storedUser);
    if (storedUser) {
      setUser(storedUser);
      setIsLoggedIn(true);
    }
    setLoading(false);
  }, []);

  const login = (userData) => {
    setUser(userData);
    setIsLoggedIn(true);
    sessionStorage.setItem("user", JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    setIsLoggedIn(false);
    sessionStorage.removeItem("user");
  };

  return (
    <SessionContext.Provider value={{ user, isLoggedIn, loading, login, logout }}>
      {children}
    </SessionContext.Provider>
  );
};
