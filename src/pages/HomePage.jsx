// import React from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useSession } from '../context/SessionContact';

// const HomePage =() =>{
//   const navigate =useNavigate();
//   const{user,logout}=useSession();
//   const handleLogout =async()=>{
//       try {
//         const{data} =await logoutUser();
//         logout(data);
//         navigate("/login");
//       } catch (error) {
//         console.log("the error :",error.message);
        
//       }
//   }
//     return (
//       <div className='p-6 bg-white rounded-lg shadow-md max-w-md mx-auto mt-10'>
//         <h2 className='text-xl font-semibold mb-4'>Welcome,{user.username}!</h2>
//         <p>you have successfully logedin and Verfied your 2FA</p>
//         <button type='button' className='mt-4 bg-red-50 text-white px-4 py-2 rounded' onClick={handleLogout}>Logout</button>
//       </div>
//     );
// };
// export default HomePage;

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { logoutUser } from '../service/authApi';
import { useSession } from '../context/SessionContact';

const HomePage = () => {
  const navigate = useNavigate();
  const { logout } = useSession();

  const handleLogout = async () => {
    try {
      await logoutUser();     // Call backend logout
      logout();               // Clear session context
      navigate('/login');     // Redirect to login page
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl">Welcome to Home Page!</h1>
      <button onClick={handleLogout} className="mt-4 bg-red-500 text-white px-4 py-2 rounded">
        Logout
      </button>
    </div>
  );
};

export default HomePage;
