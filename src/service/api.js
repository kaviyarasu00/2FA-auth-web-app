import axios from "axios";


export default axios.create({
        baseURL:`http://localhost:7001/api`  //temp url back-end
});
















// // src/service/api.js
// const BASE_URL = 'http://localhost:7001'; // ✅ Corrected to 7001

// export const apiRequest = async (url, options = {}) => {
//   const res = await fetch(${BASE_URL}${url}, {
//     credentials: 'include',
//     headers: {
//       'Content-Type': 'application/json',
//     },
//     ...options,
//   });

//   const data = await res.json();

//   if (!res.ok) {
//     throw new Error(data.message || 'API request failed');
//   }

//   return data;
// };