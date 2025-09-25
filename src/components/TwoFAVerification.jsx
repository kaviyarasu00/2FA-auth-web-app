// import React, { useState } from 'react';
// import { verify2FA } from '../service/authApi';

// const TwoFAVerification = ({onVerifySuccess,onResetSuccess}) => {
//   const[otp,setOtp]=useState("");
//   const [error,setError] =useState("");
//   const handleTokenVerification =async(e)=>{
//     e.preventDefault();
//     try {
//       const{data} =await verify2FA(otp);
//       onVerifySuccess(data);
//     } catch (error) {
//       setOtp("");
//       console.log("the error is : ",error.message);
//       setError("invalid otp");
      
      
//     }

//   };

//   const handleReset = async()=>{
//     try {
//       const{data} =await reset2FA();
//       onResetSuccess(data)
//     } catch (error) {
//       console.log("the error is : ",error.message);
//       setError(error.message);
//     }
//   }
//   return( 
//       <form 
//           onSubmit={handleTokenVerification} 
//          className='bg-zinc-300 rounded-lg shadow-md w-full max-w-sm mx-auto'>
//         <div className="pt-6">
//             <h2 className="text-3xl text-center font-extralight">
//               Validate TOTP
//             </h2>
//         </div>
//         <hr className='text-gray-200 mt-2 mb-2'/>
//         <p className='text-center text-gray-600 text-lg font-light'>please enter 6-digit time based OTP to verify 2FA authendication</p>
//          <div className='p-6'>
//             <div className='mb-4'>
//                 <label className='text-gray-700 text-sm'>TOTP</label>
//                 <input 
//                 label='TOTP'
//                 type='text'
//                  value={otp}
//                   onChange={(e)=>setOtp(e.target.value)}
//                    className='w-full p-2 border rounded mt-2' 
//                    placeholder='Enter Your TOTP'
//                    required
//                     />
//                   </div>
//                   {error && <p className='text-red-500 text-sm mb-3'>{error}</p>}
//                   <button type ="Submit" className='w-full bg-blue-500 text-white py-2 rounded-md mb-3'>Verify TOTP</button>
//                   <button type ="button" className='w-full bg-slate-500 text-white py-2 rounded-md' onClick={handleReset}>Reset TOTP</button>
//                </div>
//     </form>)
// };

// export default TwoFAVerification;





import React, { useState } from 'react';
import { verify2FA, reset2FA } from '../service/authApi'; // ✅ Make sure this is imported

const TwoFAVerification = ({ onVerifySuccess, onResetSuccess }) => {
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');

  const handleTokenVerification = async (e) => {
    e.preventDefault();
    try {
      const { data } = await verify2FA(otp);
      setError('');
      setOtp('');
      onVerifySuccess(data); // Call parent handler on success
    } catch (error) {
      setOtp('');
      console.log("Verification error:", error.response?.data || error.message);
      setError("Invalid OTP");
    }
  };

  const handleReset = async () => {
    try {
      const { data } = await reset2FA();
      setError('');
      onResetSuccess(data); // Navigate to setup page
    } catch (error) {
      console.log("Reset error:", error.response?.data || error.message);
      setError("Failed to reset 2FA");
    }
  };

  return (
    <form
      onSubmit={handleTokenVerification}
      className='bg-zinc-300 rounded-lg shadow-md w-full max-w-sm mx-auto'
    >
      <div className="pt-6">
        <h2 className="text-3xl text-center font-extralight">Validate TOTP</h2>
      </div>
      <hr className='text-gray-200 mt-2 mb-2' />
      <p className='text-center text-gray-600 text-lg font-light'>
        Please enter the 6-digit time-based OTP to verify 2FA authentication
      </p>
      <div className='p-6'>
        <div className='mb-4'>
          <label className='text-gray-700 text-sm'>TOTP</label>
          <input
            type='text'
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            className='w-full p-2 border rounded mt-2'
            placeholder='Enter Your TOTP'
            required
          />
        </div>
        {error && <p className='text-red-500 text-sm mb-3'>{error}</p>}
        <button type="submit" className='w-full bg-blue-500 text-white py-2 rounded-md mb-3'>
          Verify TOTP
        </button>
        <button type="button" className='w-full bg-slate-500 text-white py-2 rounded-md' onClick={handleReset}>
          Reset TOTP
        </button>
      </div>
    </form>
  );
};

export default TwoFAVerification;
