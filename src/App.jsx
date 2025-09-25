import { RouterProvider } from "react-router-dom";
import router from "./routes";
import "./App.css";
import { SessionProvider } from "./context/SessionContact";



function App() {

  return (
    <div className="bg-slate-950 h-screen">
      <div className="flex justify-center items-center h-screen">
        <SessionProvider>
        <RouterProvider router={router} />
        </SessionProvider>
      </div>
    </div>
  )
}

export default App



// src/App.jsx
// src/App.jsx
// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import router from "./routes";

// import LoginPage from './pages/LoginPage';
// import HomePage from './pages/HomePage';
// import Setup2FA from './pages/Setup2FA';
// import Verify2FA from './pages/Verify2FA';
// import Error from './pages/Error';

// import ProtectedRoute from './components/ProtectedRoute';
// import { SessionProvider } from './context/SessionContact';

// const App = () => {
//   const appStyle = {
//     minHeight: '100vh',
//     background:'linear-gradient(to right,darkblue , black )',
//     display: 'flex',
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: '2rem',
//     fontFamily: 'Segoe UI, sans-serif',
//   };

//   return (
//     <SessionProvider>
//       <div style={appStyle}>
//         <Router>
//           <Routes>
//             <Route
//               path="/"
//               element={
//                 <ProtectedRoute>
//                   <HomePage />
//                 </ProtectedRoute>
//               }
//             />
//             <Route path="/login" element={<LoginPage />} />
//             <Route
//               path="/setup-2fa"
//               element={
//                 <ProtectedRoute>
//                   <Setup2FA />
//                 </ProtectedRoute>
//               }
//             />
//             <Route path="/verify-2fa" element={<Verify2FA />} />
//             <Route path="*" element={<Error />} />
//           </Routes>
//         </Router>
//       </div>
//     </SessionProvider>
//   );
// };

// export default App;
