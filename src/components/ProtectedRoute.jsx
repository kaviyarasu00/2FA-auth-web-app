import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useSession } from '../context/SessionContact';

const ProtectedRoute = () => {
   const{isLoggedIn,loading} =useSession();
   console.log("The LoggedIn user is  :",isLoggedIn);
   if(loading){
    return <div >Loading....</div>
   }
    return  isLoggedIn ? <Outlet/>:<Navigate to="/login" />;
};

export default ProtectedRoute;


// src/components/ProtectedRoute.jsx
// import React from 'react';
// import { Navigate } from 'react-router-dom';
// import { useSession } from '../context/SessionContact';

// const ProtectedRoute = ({ children }) => {
//   const { user } = useSession();

//   if (!user) {
//     return <Navigate to="/login" replace />;
//   }

//   return children;
// };

// export default ProtectedRoute;