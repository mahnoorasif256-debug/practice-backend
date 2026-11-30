import axios from "axios";
import {getToken} from "../utils/auth";


export const fetchUserFromServer = async () => {
  const token = getToken();
  if (!token) return null;

  const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/auth/profile`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  return res.data.user;
};




// practice code for me //////////



// const fetuserfromserver  = async  () =>{
// const token = getToken();

//   if (!token) return null;


//   const res = axios.get(`${import.meta.env.VITE_BACKEND_URL}/auth/profile` {
// header: { Authorization: `Bearer ${token}`}

//   }), 
//   return res.data.user;
// }
