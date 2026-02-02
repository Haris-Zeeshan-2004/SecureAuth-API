import { useState } from "react";

export default function ToggleSwitch() {
  const [isOn, setIsOn] = useState(false);

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      {/* Outer Track */}
      <div
        onClick={() => setIsOn(!isOn)}
        className={`w-100 h-50 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-300 ${
          isOn ? "bg-green-500" : "bg-gray-400"
        }`}
      >
        {/* Inner Circle with Text */}
        <div
          className={`w-35 h-35 rounded-full shadow-md flex items-center justify-center text-[50px] font-bold transform transition-all duration-300 ${
            isOn ? "bg-green-500 text-white border-2 translate-x-60" : "bg-red-500 text-white border-2 translate-x-1"
          }`}
        >
          {isOn ? "ON" : "OFF"}
        </div>
      </div>
    </div>
  );
}
