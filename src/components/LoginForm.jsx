// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';
// import { register,loginUser } from '../service/authApi';

// const LoginForm = () => {
//     const [isResiter,setIsRegister] =useState(false);
//     const[username,setUsername]=useState("");
//     const[Password,setPassword]=useState("");
//     const[confirmPassword,setConfirmPassword]=useState("");
//     const[error, setError] = useState("");
//     const[message,setMessage]=useState("");
//     const handleLogin = async (e) => {
//         e.preventDefault();
//         try {
//           const { data } = await loginUser(username, Password); // backend success
      
//           setMessage(data.message);
//           setUsername("");
//           setPassword("");
//           setError("");
      
//           login({ username: data.username }); // ✅ store in context
//           navigate("/"); // ✅ redirect
      
//         } catch (error) {
//           console.log("The err is:", error.message);
//           setUsername("");
//           setPassword("");
//           setMessage("");
//           setError("Invalid login");
//         }
//       };




//     // const handleRegister =async(e)=>{
//     //   e.preventDefault();
//     //   try {
//     //     const {data} = await register(username,Password);
//     //     setIsRegister(false);
//     //     setMessage(data.message);
//     //     setUsername("");
//     //     setPassword("");
//     //     setError("")
//     //     setConfirmPassword("");
//     //   } catch (error) {
//     //      console.log("The err is :",error.message);
//     //      setUsername("");
//     //      setPassword("");
//     //      setError("");
//     //      setConfirmPassword("");
//     //      setError("Something went wrong during user registration");
//     //   }
//     // };

//     const handleRegister = async (e) => {
//         e.preventDefault();
//         try {
//           const { data } = await register(username, Password);
//           setIsRegister(false);
//           setMessage(data.message);
//           setUsername("");
//           setPassword("");
//           setConfirmPassword("");
//           setError(""); // Clear errors if success
//         } catch (error) {
//           console.log("The err is:", error.message);
      
//           setUsername("");
//           setPassword("");
//           setConfirmPassword("");
      
//           // Set user-friendly error message
//           if (error.response && error.response.status === 409) {
//             setError("Username already exists");
//           } else {
//             setError("Something went wrong during user registration");
//           }
      
//           setMessage(""); // Clear success message
//         }
//       };
      

//     const handleRegisterToogle=()=>{
//              setIsRegister(!isResiter);
//              setError("");
//              setMessage("");
//     }
//     return (
//         <form onSubmit={isResiter ? handleRegister : handleLogin} 
//         className='bg-zinc-300 rounded-lg shadow-md w-full max-w-sm mx-auto'>
//             <div className="pt-6">
//                 <h2 className="text-3xl text-center font-extralight">{isResiter ? "CreateAccount": "Login"}</h2>
//             </div>
//             <hr className='text-gray-200 mt-2 mb-2'/>
//             <p className='text-center bg-yellow-300 text-blue-600 text-lg font-ligh'>Tarcin</p>
//             <p className='text-center text-gray-600 text-lg font-light'>{isResiter ? "Looks like you are new here":"We are glad to see you again !"}</p>
//              <div className='p-6'>
//                 <div className='mb-4'>
//                     <label className='text-gray-700 text-sm'>Username :</label>
//                     <input 
//                     label='Username'
//                     type='text'
//                      value={username}
//                       onChange={(e)=>setUsername(e.target.value)}
//                        className='w-full p-2 border rounded mt-2' 
//                        placeholder='Enter Your Username'
//                        required
//                         />

                       

//                 </div>
//                 <div className='mb-4'>
//                     <label className='text-gray-700 text-sm'>Password :</label>
//                     <input 
//                     label='Password'
//                     type='password'
//                     value={Password}
//                     onChange={(e)=>setPassword(e.target.value)}
//                     className='w-full p-2 border rounded mt-2' 
//                     placeholder='Enter Your Password'
//                     required
//                     />
//                     </div>
//                     {isResiter ?(<div className='mb-4'>
//                     <label className='text-gray-700 text-sm'>Confirm Password :</label>
//                     <input 
//                     label='Confirm Password'
//                     type='password'
//                     value={confirmPassword}
//                     onChange={(e)=>setConfirmPassword(e.target.value)}
//                     className='w-full p-2 border rounded mt-2' 
//                     placeholder='Enter Your Password'
//                     required
//                     />
//                     </div>):("")}

//                     {error && <p className='text-red-500 text-sm mb-3'>{error}</p>}
//                     {message && <p className='text-green-500 text-sm mb-3' >{message}</p>}
//                     <button type ="Submit" className='w-full bg-blue-500 text-white py-2 rounded-md'>{isResiter ? "Register":"Login"}</button>
//                     <div>
//                         <p className='pt-4 text-center text-gray-950 text-sm'>{isResiter ? "Already have an account ?":"Dont have an account ?"}{""} <Link to="" onClick={handleRegisterToogle}>{isResiter ? "Login":"CreateAccount"}</Link> </p>
//                     </div>
//             </div>
//         </form>
//     );
// };

// export default LoginForm;


import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { register, loginUser } from '../service/authApi';
import { useSession } from '../context/SessionContact'; // ✅ Session context

const LoginForm = () => {
  const [isResiter, setIsRegister] = useState(false);
  const [username, setUsername] = useState("");
  const [Password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const { login } = useSession(); // ✅ Context login method
  const navigate = useNavigate(); // ✅ For redirection

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const { data } = await loginUser(username, Password);

      setMessage(data.message);
      setUsername("");
      setPassword("");
      setError("");

      login({ username: data.username }); // ✅ Store in context
      navigate("/"); // ✅ Redirect to home/dashboard
    } catch (error) {
      console.log("The err is:", error.message);
      setUsername("");
      setPassword("");
      setMessage("");
      setError("Invalid login");
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const { data } = await register(username, Password);
      setIsRegister(false);
      setMessage(data.message);
      setUsername("");
      setPassword("");
      setConfirmPassword("");
      setError("");
    } catch (error) {
      console.log("The err is:", error.message);
      setUsername("");
      setPassword("");
      setConfirmPassword("");
      if (error.response && error.response.status === 409) {
        setError("Username already exists");
      } else {
        setError("Something went wrong during user registration");
      }
      setMessage("");
    }
  };

  const handleRegisterToogle = () => {
    setIsRegister(!isResiter);
    setError("");
    setMessage("");
  };

  return (
    <form onSubmit={isResiter ? handleRegister : handleLogin}
      className='bg-zinc-300 rounded-lg shadow-md w-full max-w-sm mx-auto'>
      <div className="pt-6">
        <h2 className="text-3xl text-center font-extralight">
          {isResiter ? "Create Account" : "Login"}
        </h2>
      </div>
      <hr className='text-gray-200 mt-2 mb-2' />
      <p className='text-center bg-yellow-300 text-blue-600 text-lg font-light'>Tarcin</p>
      <p className='text-center text-gray-600 text-lg font-light'>
        {isResiter ? "Looks like you are new here" : "We are glad to see you again!"}
      </p>
      <div className='p-6'>
        <div className='mb-4'>
          <label className='text-gray-700 text-sm'>Username :</label>
          <input
            type='text'
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className='w-full p-2 border rounded mt-2'
            placeholder='Enter Your Username'
            required
          />
        </div>
        <div className='mb-4'>
          <label className='text-gray-700 text-sm'>Password :</label>
          <input
            type='password'
            value={Password}
            onChange={(e) => setPassword(e.target.value)}
            className='w-full p-2 border rounded mt-2'
            placeholder='Enter Your Password'
            required
          />
        </div>

        {isResiter && (
          <div className='mb-4'>
            <label className='text-gray-700 text-sm'>Confirm Password :</label>
            <input
              type='password'
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className='w-full p-2 border rounded mt-2'
              placeholder='Confirm Your Password'
              required
            />
          </div>
        )}

        {error && <p className='text-red-500 text-sm mb-3'>{error}</p>}
        {message && <p className='text-green-500 text-sm mb-3'>{message}</p>}

        <button type="submit" className='w-full bg-blue-500 text-white py-2 rounded-md'>
          {isResiter ? "Register" : "Login"}
        </button>

        <div>
          <p className='pt-4 text-center text-gray-950 text-sm'>
            {isResiter ? "Already have an account?" : "Don't have an account?"}{" "}
            <Link to="#" onClick={handleRegisterToogle}>
              {isResiter ? "Login" : "Create Account"}
            </Link>
          </p>
        </div>
      </div>
    </form>
  );
};

export default LoginForm;







