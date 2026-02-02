import { useContext, useState } from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import { AppContent } from "../Context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";

const Login = () => {
  const navigate = useNavigate();

  const { backendurl, setisloggedin, setuserdata, fetchUserProfile } =
    useContext(AppContent);

  const [State, setState] = useState("Sign Up");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      axios.defaults.withCredentials = true;

      if (State === "Sign Up") {
        const { data } = await axios.post(`${backendurl}/api/auth/Register`, {
          name,
          email,
          password,
        });

        if (data.success) {
          toast.success("Account created successfully!");
          setisloggedin(true);
          await fetchUserProfile();
          navigate("/");
        } else {
          toast.error(data.message || "Something went wrong");
        }
      } else {
        const { data } = await axios.post(`${backendurl}/api/auth/Login`, {
          email,
          password,
        });

        if (data.success) {
          toast.success("Logged in successfully!");
          setisloggedin(true);
          await fetchUserProfile();
          navigate("/");
        } else {
          toast.error(data.message || "Invalid credentials");
        }
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen px-6 sm:px-0 bg-gradient-to-br from-blue-200 to-purple-400">
      <img
        onClick={() => navigate("/")}
        src={assets.logo}
        alt=""
        className="absolute left-5 sm:left-20 top-5 w-20 sm:w-32 cursor-pointer"
      />
      <div className="w-full max-w-md bg-slate-900 p-10 rounded-2xl shadow-lg">
        <h2 className="text-4xl  text-center font-bold text-white mb-1">
          {State === "Sign Up" ? "Create Account" : "Login"}
        </h2>
        <p className=" text-indigo-200 text-center mb-6">
          {State === "Sign Up"
            ? "Create your account"
            : "Login to your Account"}
        </p>
        <form onSubmit={onSubmitHandler}>
          {State === "Sign Up" && (
            <div className="mb-4 flex items-center gap-3 px-4 py-2.5 rounded-full bg-gray-100 border border-gray-200">
              <img src={assets.person_icon} alt="" className="w-5 h-5" />
              <input
                onChange={(e) => setName(e.target.value)}
                value={name}
                type="text"
                placeholder="Full Name"
                required
                className="text-gray-800 bg-transparent w-full outline-none placeholder:text-gray-400"
              />
            </div>
          )}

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
          <p
            onClick={() => navigate("/reset-password")}
            className="mb-4 text-indigo-500 cursor-pointer"
          >
            Forget Password?
          </p>
          <button
            className="w-full py-2.5 text-white font-medium rounded-full bg-gradient-to-r
          from-indigo-500 to-indigo-900"
          >
            {State}
          </button>
        </form>
        {State === "Sign Up" ? (
          <p className="text-gray-400 text-center text-xs mt-4">
            Already have an account?{"  "}
            <span
              onClick={() => setState("Login")}
              className="text-blue-400 cursor-pointer underline"
            >
              Login here
            </span>
          </p>
        ) : (
          <p className="text-gray-400 text-center text-xs mt-4">
            Don't have an account?{"  "}
            <span
              onClick={() => setState("Sign Up")}
              className="text-blue-400 cursor-pointer underline"
            >
              Sign Up
            </span>
          </p>
        )}
      </div>
    </div>
  );
};

export default Login;
