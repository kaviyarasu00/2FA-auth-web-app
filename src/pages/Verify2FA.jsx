
// import React from 'react';
// import { useNavigate } from 'react-router-dom';
// import TwoFAVerification from '../components/TwoFAVerification';

// const Verify2FA = () => {
//     const navigate =useNavigate();

//     const handleVerification =async()=>{
//       if(data){
//         navigate("/")
//       }
//     };

//     const handle2FAReset = async()=>{
//         if(data){
//           navigate("/setup-2fa")
//         }
//     };

//     return <TwoFAVerification 
//     onVerifySuccess={handleVerification} 
//     onResetSuccess={hanlde2FAReset}/>
// };

// export default Verify2FA;



// import React from 'react';
// import { useNavigate } from 'react-router-dom';
// import TwoFAVerification from '../components/TwoFAVerification';

// const Verify2FA = () => {
//     const navigate = useNavigate();

//     const handleVerification = async () => {
//         // If verification succeeds, navigate to home
//         navigate("/");
//     };

//     const handle2FAReset = async () => {
//         // If reset succeeds, go to setup page
//         navigate("/setup-2fa");
//     };

//     return (
//         <TwoFAVerification 
//             onVerifySuccess={handleVerification} 
//             onResetSuccess={handle2FAReset}
//         />
//     );
// };

// export default Verify2FA;



import React from 'react';
import { useNavigate } from 'react-router-dom';
import TwoFAVerification from '../components/TwoFAVerification';

const Verify2FA = () => {
  const navigate = useNavigate();

  const handleVerification = () => {
    // Show a toast (optional)
    // toast.success("2FA Verified Successfully");
    navigate("/");
  };

  const handle2FAReset = () => {
    // toast.info("2FA Resetting...");
    navigate("/setup-2fa");
  };

  return (
    <TwoFAVerification 
      onVerifySuccess={handleVerification} 
      onResetSuccess={handle2FAReset}
    />
  );
};

export default Verify2FA;
