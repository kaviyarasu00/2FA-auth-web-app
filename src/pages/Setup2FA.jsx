// import React from 'react';
// import TwoFAsetup from"../components/TwoFASetup";
// import { useNavigate } from 'react-router-dom';

// const Setup2FA = () => {
//   const navigate= useNavigate();
//   const handleSetupComplete =()=>{
//     navigate("/verify-2fa");
//   }
//   return <TwoFAsetup onSetupComplete={handleSetupComplete}/>;
  
// };

// export default Setup2FA;



// import React from "react";
// import { useNavigate } from "react-router-dom";
// import TwoFASetup from "../components/TwoFASetup";

// const Setup2FA = () => {
//   const navigate = useNavigate();

//   const handle2FASetupComplete = () => {
//     console.log("✅ Navigating to /verify-2fa");
//     // After QR code shown and user ready
//     navigate("/verify-2fa");
//   };

//   return (
//     <TwoFASetup onSetupComplete={handle2FASetupComplete} />
//   );
// };

// export default Setup2FA;


import React from 'react';
import { useNavigate } from 'react-router-dom';
import TwoFAQrCode from '../components/TwoFASetup';

const Setup2FA = () => {
  const navigate = useNavigate();

  const handleContinue = () => {
    console.log("✅ Navigating to /verify-2fa");
    navigate('/verify-2fa');
  };

  return <TwoFAQrCode onContinue={handleContinue} />;
};

export default Setup2FA;

