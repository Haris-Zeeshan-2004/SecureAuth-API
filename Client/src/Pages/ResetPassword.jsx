import React, { useContext, useState } from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { AppContent } from "../Context/AppContext";
import { toast } from "react-toastify";

const ResetPassword = () => {
  axios.defaults.withCredentials = true;
  const { backendurl } = useContext(AppContent);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isEmailsend, setisEmailsend] = useState("");
  const [otp, setotp] = useState(0);
  const [otpsubmitted, setotpsubmitted] = useState(false);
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

  const onSubmitEmail = async (e) => {
    e.preventDefault();

    try {
      const { data } = await axios.post(
        `${backendurl}/api/auth/send-reset-otp`,
        { email },
        { withCredentials: true }
      );

      if (data.success) {
        toast.success(data.message);
        setisEmailsend(true);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const onSubmitotp = async (e) => {
    e.preventDefault();

    const otpArray = inputref.current.map((e) => e.value);
    setotp(otpArray.join(""));
    setotpsubmitted(true);
  };

  const onSubmitNewpassword = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(
        `${backendurl}/api/auth/reset-password`,
        { email, otp, newPassword: password },
        { withCredentials: true }
      );

      if (data.success) {
        toast.success(data.message);
        navigate("/login");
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

      {!isEmailsend && (
        <form
          onSubmit={onSubmitEmail}
          className="bg-slate-900 p-8 text-sm rounded-lg shadow-lg w-96"
        >
          <h1 className="text-white text-2xl text-center mb-2 font-semibold">
            Reset Password
          </h1>
          <p className="text-center mb-6 text-indigo-300">
            Enter your registered email address.
          </p>
          <div className="mb-4 flex items-center gap-3 px-4 py-2.5 rounded-full bg-gray-100 border border-gray-200">
            <img src={assets.mail_icon} alt="" className="w-5 h-5" />
            <input
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              type="email"
              placeholder="Email"
              required
              className="text-gray-800 bg-transparent w-full outline-none placeholder:text-gray-400"
            />
          </div>
          <button
            className="w-full py-2.5 text-white font-medium rounded-full bg-gradient-to-r
          from-indigo-500 to-indigo-900"
          >
            Submit
          </button>
        </form>
      )}

      {isEmailsend && !otpsubmitted && (
        <form
          onSubmit={onSubmitotp}
          className="bg-slate-900 p-8 text-sm rounded-lg shadow-lg w-96"
        >
          <h1 className="text-white text-2xl text-center mb-6 font-semibold">
            Reset Password OTP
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
            Submit
          </button>
        </form>
      )}

      {isEmailsend && otpsubmitted && (
        <form
          onSubmit={onSubmitNewpassword}
          className="bg-slate-900 p-8 text-sm rounded-lg shadow-lg w-96"
        >
          <h1 className="text-white text-2xl text-center mb-2 font-semibold">
            New Password
          </h1>
          <p className="text-center mb-6 text-indigo-300">
            Enter your new password below.
          </p>
          <div className="mb-4 flex items-center gap-3 px-4 py-2.5 rounded-full bg-gray-100 border border-gray-200">
            <img src={assets.lock_icon} alt="" className="w-5 h-5" />
            <input
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              type="password"
              placeholder="Password"
              required
              className="text-gray-800 bg-transparent w-full outline-none placeholder:text-gray-400"
            />
          </div>
          <button
            className="w-full py-2.5 text-white font-medium rounded-full bg-gradient-to-r
          from-indigo-500 to-indigo-900"
          >
            Submit
          </button>
        </form>
      )}
    </div>
  );
};

export default ResetPassword;
