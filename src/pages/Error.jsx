// import React from 'react';

// const Error = () => {
//     return (
//         <div> Error </div>
//     );
// };

// export default Error;


// src/pages/Error.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Error = () => {
  return (
    <section className="error-page">
      <h1>404 - Page Not Found</h1>
      <p>The page you're looking for doesn't exist.</p>
      <Link to="/">Go back to Home</Link>
    </section>
  );
};

export default Error;