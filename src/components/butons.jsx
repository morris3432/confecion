'use client'
import React from "react";

const Butons = ({className ="bg-white/40", label, onDo, icon, desabled=false}) =>{
  return(
    <button
      className={`w-36 py-1 rounded-2xl flex items-center justify-center gap-2 ${className}`}
      onClick={onDo}
      disabled={desabled}
    >
      <h1>{label}</h1>
      {icon && icon}
    </button>
  )
}

export default Butons