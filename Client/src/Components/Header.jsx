import React, { useContext } from "react";
import { assets } from "../assets/assets";
import { AppContent } from "../Context/AppContext";

const Header = () => {
  const { userdata, isloggedin } = useContext(AppContent);

  return (
    <div className="flex flex-col items-center mt-20 px-4 text-center text-gray-800">
      <img
        src={assets.header_img}
        alt=""
        className="w-36 h-36 rounded-full mb-6"
      />

      <h1 className="flex items-center gap-2 text-xl sm:text-3xl font-medium mb-2">
        {isloggedin && userdata?.name
          ? `Hey, ${userdata.name}`
          : "Hey Developers"}{" "}
        <img src={assets.hand_wave} alt="" className="w-8 aspect-square" />
      </h1>

      <h2 className="text-3xl sm:text-5xl font-semibold mb-3">
        {isloggedin && userdata?.name
          ? `Welcome back to our app`
          : "Welcome to our app"}
      </h2>

      <p className="mb-4 max-w-md">
        Let's go with a smarter way to work, create, and succeed!
      </p>

      <button className="border border-gray-800 rounded-full px-8 py-2 hover:bg-gray-100 transition-all">
        {isloggedin ? "Continue" : "Get Started"}
      </button>
    </div>
  );
};

export default Header;
