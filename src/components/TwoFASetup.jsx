// import React, { useEffect } from 'react';
// import { useState } from 'react';
// import Setup2FA from '../pages/Setup2FA';



// const TwoFASetup = ({onSetupComplete}) => {
//     const [response,setResponse]=useState("");
//      const [message,setMessage]=useState("");

//      const fetchQRCode =async()=>{
//        const {data} =await Setup2FA();
//        console.log(data);
       
//        setResponse(data);
//      };

//      useEffect(()=>{
//         fetchQRCode();
//      },[]);

//     const copyClipBoard =async()=>{
//         await navigator.clipboard.writeText(response.secret);

//     }
//   return ( 
//     <div
       
//      className='bg-zinc-300 rounded-lg shadow-md w-full max-w-sm mx-auto'>
//         <div className="pt-6">
//             <h2 className="text-3xl text-center font-extralight">TURN ON 2FA VERIFICATION</h2>
//         </div>
//         <hr className='text-gray-200 mt-2 mb-2'/>
//         <p className='text-center bg-yellow-300 text-blue-600 text-lg font-ligh'>Tarcin</p>
//         <p className='text-center text-gray-600 text-lg font-light pr-6 pl-6'>Scan the Qr code below with your authendicater app</p>
//          <div className='p-6'>
//             <div className='flex justify-center'>
//                 {response.qrCode ? (  <img src={response.qrCode} alt="2FA QR CODE"className='mb-4 border rounded-md' />
//             ): ("") }
              
//             </div>
//             <div className='flex items-center mt-3 mb-3'>
//                 <div className='border-t border-1 border-gray-200 flex-grow'></div>
//                 <div className='text-gray-600 text-small font-light pr-5 pl-5'>QR ENTER THE CODE MANUALLY</div>
//                 <div className='border-t border-1 border-gray-200 flex-grow'></div>
//             </div>
//             <div className='mb-6'>
//                 {message && <p className='text-green-600 text-sm mb-3'>{message}</p>}
//                 <input readOnly defaultValue=""value={response.secret} className='w-full border rounded mt-2 text-xs text-gray-600 p-4' 
//                 onClick={copyClipBoard}
//                 />
//             </div>
//             <button onClick={onSetupComplete} className='w-full bg-blue-500 text-white py-2 rounded-md'>Continue to Verification</button>
//         </div>
//     </div>

    

// );
// };

// export default TwoFASetup;





// import React, { useEffect, useState } from 'react';
// import { setup2FA } from '../service/authApi'; // ✅ correct API call

// const TwoFASetup = ({ onSetupComplete }) => {
//   const [response, setResponse] = useState({});
//   const [message, setMessage] = useState("");

//   const fetchQRCode = async () => {
//     try {
//       const { data } = await setup2FA(); // ✅ correct API usage
//       console.log(data);
//       setResponse(data);
//     } catch (error) {
//       console.error("Failed to fetch QR code", error);
//     }
//   };

//   useEffect(() => {
//     fetchQRCode();
//   }, []);

//   const copyClipBoard = async () => {
//     await navigator.clipboard.writeText(response.secret);
//     setMessage("Secret copied to clipboard");
//   };

//   return (
//     <div className='bg-zinc-300 rounded-lg shadow-md w-full max-w-sm mx-auto'>
//       <div className="pt-6">
//         <h2 className="text-3xl text-center font-extralight">TURN ON 2FA VERIFICATION</h2>
//       </div>
//       <hr className='text-gray-200 mt-2 mb-2' />
//       <p className='text-center bg-yellow-300 text-blue-600 text-lg font-light'>Tarcin</p>
//       <p className='text-center text-gray-600 text-lg font-light pr-6 pl-6'>
//         Scan the QR code below with your authenticator app
//       </p>
//       <div className='p-6'>
//         <div className='flex justify-center'>
//           {response.qrCode ? (
//             <img
//               src={response.qrCode}
//               alt="2FA QR Code"
//               className='mb-4 border rounded-md'
//             />
//           ) : (
//             <p>Loading QR code...</p>
//           )}
//         </div>
//         <div className='flex items-center mt-3 mb-3'>
//           <div className='border-t border-1 border-gray-200 flex-grow'></div>
//           <div className='text-gray-600 text-sm font-light px-5'>OR ENTER CODE MANUALLY</div>
//           <div className='border-t border-1 border-gray-200 flex-grow'></div>
//         </div>
//         <div className='mb-6'>
//           {message && <p className='text-green-600 text-sm mb-3'>{message}</p>}
//           <input
//             readOnly
//             value={response.secret || ""}
//             className='w-full border rounded mt-2 text-xs text-gray-600 p-4'
//             onClick={copyClipBoard}
//           />
//         </div>
//         <button onClick={onSetupComplete} className='w-full bg-blue-500 text-white py-2 rounded-md'>
//           Continue to Verification
//         </button>
//       </div>
//     </div>
//   );
// };

// export default TwoFASetup;



import React from "react";

const TwoFAQrCode = ({ onContinue }) => {
  // Static QR content (TOTP URI)
  const secret = "6TPYV3MF6ZHJZYSZ";
  const issuer = "Tarcin";
  const username = "exampleuser";
  const totpURI = `otpauth://totp/${issuer}:${username}?secret=${secret}&issuer=${issuer}`;

  // Generate QR via public API (no backend needed)
  const qrCodeURL = `https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(
    totpURI
  )}&size=200x200`;

  return (
    <div className="bg-zinc-300 rounded-lg shadow-md w-full max-w-sm mx-auto mt-10 p-6">
      <h2 className="text-2xl text-center font-semibold mb-3">TURN ON 2FA VERIFICATION</h2>
      <hr className="border-gray-400 mb-3" />
      <p className="text-center bg-yellow-300 text-blue-600 text-lg font-light mb-2">Tarcin</p>
      <p className="text-center text-gray-700 mb-4">
        Scan the QR code below with your authenticator app
      </p>

      <div className="flex justify-center mb-4">
        <img
          src={qrCodeURL}
          alt="2FA QR Code"
          className="border p-2 rounded-md shadow"
        />
      </div>

      <div className="flex items-center mb-4">
        <div className="border-t border-gray-400 flex-grow" />
        <span className="px-2 text-gray-500 text-sm">OR ENTER CODE MANUALLY</span>
        <div className="border-t border-gray-400 flex-grow" />
      </div>

      <input
        readOnly
        value={secret}
        onClick={() => {
          navigator.clipboard.writeText(secret);
          alert("Secret copied to clipboard!");
        }}
        className="w-full p-3 text-sm border rounded bg-white text-gray-800 mb-4 cursor-pointer"
      />

      <button
        onClick={onContinue}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded"
      >
        Continue to Verification
      </button>
    </div>
  );
};

export default TwoFAQrCode;
