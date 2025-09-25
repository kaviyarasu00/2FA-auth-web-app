import React from 'react';
import LoginForm from '../components/LoginForm';
import { useSession } from '../context/SessionContact';
import { useNavigate } from 'react-router-dom';

const LoginPage =() =>{
  const navigate =useNavigate();
  const{login} = useSession();
  const handleLoginSucess = (userData)=>{
    console.log("the logged in userdata :", userData);
    login(userData);
    if(!userData.isMfaActive){
      navigate("/setup-2fa");
    }else{
      navigate("/verify-2fa");
    }
  }
  return <LoginForm onLoginSuccess={handleLoginSucess}/>;
};
export default LoginPage;



// src/pages/LoginPage.jsx
// import React from 'react';
// import { useNavigate } from 'react-router-dom';
// import LoginForm from '../components/LoginForm';
// import { useSession } from '../context/SessionContact';

// const LoginPage = () => {
//   const navigate = useNavigate();
//   const { login } = useSession();

//   const handleLoginSuccess = (userData) => {
//     login(userData);

//     // If 2FA is enabled, redirect to verification page
//     if (userData.twoFactorEnabled) {
//       navigate('/verify-2fa');
//     } else {
//       navigate('/dashboard');
//     }
//   };

//   return (
//     <section className="login-page">
//       <h1></h1>
//       <LoginForm onLoginSuccess={handleLoginSuccess} />
//     </section>
//   );
// };

// export default LoginPage;
