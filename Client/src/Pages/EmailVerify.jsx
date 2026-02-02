import React, { useContext } from "react";
import { assets } from "../assets/assets";
import axios from "axios";
import { AppContent } from "../Context/AppContext";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const EmailVerify = () => {
  axios.defaults.withCredentials = true;
  const { backendurl, fetchUserProfile, lisloggedin, userdata } =
    useContext(AppContent);

  const navigate = useNavigate();
  const inputref = React.useRef([]);

  const HandleInput = (e, index) => {
    if (e.target.value.length > 0 && index < inputref.current.length - 1) {
      inputref.current[index + 1].focus();
    }
  };
  const keyspace = (e, index) => {
    if (e.key === "Backspace" && e.target.value === "" && index > 0) {
      inputref.current[index - 1].focus();
    }
  };

  const handlepaste = (e) => {
    const paste = e.clipboardData.getData("text");
    const pasteArray = paste.split("");
    pasteArray.forEach((char, index) => {
      if (inputref.current[index]) {
        inputref.current[index].value = char;
      }
    });
  };
  const onSubmitHandler = async (e) => {
    e.preventDefault();

    const otpArray = inputref.current.map((e) => e.value);
    if (otpArray.some((val) => val === "")) {
      toast.error("Please fill all OTP fields");
      return;
    }

    const otp = otpArray.join("");
    try {
      const { data } = await axios.post(
        `${backendurl}/api/auth/verify-email`,
        { otp },
        { withCredentials: true }
      );

      if (data.success) {
        toast.success(data.message);
        await fetchUserProfile();
        navigate("/");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-200 to-purple-400">
      <img
        onClick={() => navigate("/")}
        src={assets.logo}
        alt=""
        className="absolute left-5 sm:left-20 top-5 w-20 sm:w-32 cursor-pointer"
      />

      <form
        onSubmit={onSubmitHandler}
        className="bg-slate-900 p-8 text-sm rounded-lg shadow-lg w-96"
      >
        <h1 className="text-white text-2xl text-center mb-6 font-semibold">
          Email Verify OTP
        </h1>
        <p className="text-center mb-6 text-indigo-300">
          Enter the 6-digit code sent your E-mail id.
        </p>
        <div className="flex justify-between mb-8" onPaste={handlepaste}>
          {Array(6)
            .fill(0)
            .map((_, index) => (
              <input
                type="text"
                maxLength="1"
                key={index}
                required
                className="w-12 h-12 rounded-md text-center text-white text-lg bg-slate-700"
                ref={(e) => (inputref.current[index] = e)}
                onInput={(e) => HandleInput(e, index)}
                onKeyDown={(e) => keyspace(e, index)}
              />
            ))}
        </div>

        <button
          className="w-full py-2.5 text-white font-medium rounded-full bg-gradient-to-r
          from-indigo-500 to-indigo-900"
        >
          Verify Email
        </button>
      </form>
    </div>
  );
};

export default EmailVerify;
