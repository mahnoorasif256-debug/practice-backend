import { createContext, useContext, useEffect, useState } from "react";
import { getToken, setUser as saveUserToStorage } from "../utils/auth";
import { fetchUserFromServer } from "../services/authservice";

const Authcontext = createContext();

export const Authprovider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const loader = async () => {
    const token = getToken();
    if (!token) {
      setLoading(false);
      return;
    }

    try {
      const serverUser = await fetchUserFromServer();
      setUser(serverUser);
      if (serverUser) {
        saveUserToStorage(serverUser);
      }
    } catch (error) {
      console.log("error in fetching user ", error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loader();
  }, []);

  return (
    <Authcontext.Provider value={{ user, setUser, loading, setLoading, loader }}>
      {children}
    </Authcontext.Provider>
  );
};


export const useAuthcontext = () => useContext(Authcontext);