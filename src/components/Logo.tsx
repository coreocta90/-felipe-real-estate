import React from "react";

export default function Logo() {
  return (
    <div 
      id="logo-container" 
      className="w-8 h-8 rounded-full border-2 border-[#5E0ED7] flex items-center justify-center flex-shrink-0 select-none"
    >
      <div id="logo-dot" className="w-2.5 h-2.5 rounded-full bg-[#5E0ED7]" />
    </div>
  );
}
