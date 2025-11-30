// Boxes.jsx
import React from "react";
import { useState } from "react";

export function Textbox({onChange,value,className="",type,placeholder,id}) { return (
<div>
  <input type={type} id={id}
  value={value}
  onChange={onChange}
  className={`font-bold text-red-500 bg-white border border-default-medium text-heading text-sm border-gray-300 rounded-xl block w-full px-3 py-2.5 shadow-xs placeholder:text-white ${className}`} placeholder={placeholder} required /> 
  </div> ); }

export function PasswordBox({ onChange, value, className = "", placeholder, id }) {
  
  const [type, setType] = useState("password");
  const [icon, setIcon] = useState("/icons/hide.png"); // your default image

  const handleToggle = () => {
    if (type === "password") {
      setType("text");
      setIcon("/icons/show.png"); // your open-eye image
    } else {
      setType("password");
      setIcon("/icons/hide.png"); // your closed-eye image
    }
  };

  return (
    <div className="relative w-full">
      <input
        type={type}
        id={id}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`font-bold text-red-500 bg-white border border-gray-300 rounded-xl text-sm w-full px-3 py-2.5 shadow-xs  ${className}`}
        required
      />

      {/* Password Eye Icon */}
      <img
        src={icon}
        onClick={handleToggle}
        className="w-6 h-6 absolute right-3 top-1/2 -translate-y-1/7 cursor-pointer"
      />
    </div>
  );
}