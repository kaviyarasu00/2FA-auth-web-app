import {createBrowserRouter} from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import Error from "./pages/Error";
import Verify2FA from "./pages/Verify2FA";
import  Setup2FA from "./pages/Setup2FA";
import HomePage from"./pages/HomePage";
import ProtectedRoute from "./components/ProtectedRoute";


 const router = createBrowserRouter([
    {
        path:"/login",
        element:<LoginPage/>,
        errorElement:<Error/>,
    },

    {
        element:<ProtectedRoute/>,
        children:[
            {
                path:"/",
                element:<HomePage/>,
                errorElement:<Error/>,
            },
            {
                path: "/setup-2fa",
                element: <Setup2FA />,
                errorElement: <Error />,
              },
              
            {
                path:"/verify-2fa",
                element:<Verify2FA/>,
                errorElement:<Error/>,
            },
        ]
    },

    {
        path:"/",
        element:<HomePage/>,
        errorElement:<Error/>,
    },
    {
        path:"/setup-2fa",
        element:<Setup2FA/>,
        errorElement:<Error/>,
    },
    {
        path:"/verify-2fa",
        element:<Verify2FA/>,
        errorElement:<Error/>,
    },
]);

export default router;



// src/routes.jsx
// import LoginPage from './pages/LoginPage';
// import HomePage from './pages/HomePage';
// import Setup2FA from './pages/Setup2FA';
// import Verify2FA from './pages/Verify2FA';
// import Error from './pages/Error';
// import router from '../../Backend/src/routs/authRoutes';
// import ProtectedRoute from './components/ProtectedRoute';

// const routes = [
//   {
//     path: '/',
//     element: (
//       <ProtectedRoute>
//         <HomePage />
//       </ProtectedRoute>
//     ),
//   },
//   {
//     path: '/login',
//     element: <LoginPage />,
//   },
//   {
//     path: '/setup-2fa',
//     element: (
//       <ProtectedRoute>
//         <Setup2FA />
//       </ProtectedRoute>
//     ),
//   },
//   {
//     path: '/verify-2fa',
//     element: <Verify2FA />,
//   },
//   {
//     path: '*',
//     element: <Error />,
//   },
// ];

// export default router;