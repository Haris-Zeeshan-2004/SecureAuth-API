import axios from "axios";
import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";

export const AppContent = createContext();

export const Provider = ({ children }) => {
  const backendurl = import.meta.env.VITE_BACKEND_URL;

  const [isloggedin, setisloggedin] = useState(false);
  const [userdata, setuserdata] = useState(null);

  const fetchUserProfile = async () => {
    try {
      axios.defaults.withCredentials = true;
      const { data } = await axios.get(`${backendurl}/api/auth/userprofile`);
      if (data.success) {
        setuserdata(data.userprofile);
      }
    } catch (err) {
      console.error("Error fetching user profile:", err);
    }
  };

  const isauth = async () => {
    try {
      axios.defaults.withCredentials = true;
      const { data } = await axios.get(`${backendurl}/api/auth/is-auth`);
      if (data.success) {
        setisloggedin(true);
        await fetchUserProfile();
      }
    } catch (error) {
      if (error.response?.status !== 401) {
        toast.error(error.response?.data?.message || error.message);
      }
    }
  };

  useEffect(() => {
    isauth();
  }, []);

  const value = {
    backendurl,
    isloggedin,
    setisloggedin,
    userdata,
    setuserdata,
    fetchUserProfile,
  };

  return <AppContent.Provider value={value}>{children}</AppContent.Provider>;
};
