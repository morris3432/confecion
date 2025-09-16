"use client"
import React, {useContext} from "react";
import { AlertContext } from "@/context/alert";

const Notify =({title, message, messageAction })=>{
  const {setAlert} = useContext(AlertContext)

  const close = () => {
    setAlert({
      title: "",
      message: "",
      action: false
    })
  }

  return(
  <div className="absolute top-0 left-0 w-full h-full p-14 flex items-center justify-center bg-black/90">
    <div className="flex flex-col w-full bg-white/20 p-5 rounded-2xl border-2 border-pink-800">
      <h1 className="text-xl ">{title}</h1>
      <h2 className="text-lg">{message}</h2>
      <div className="w-full flex items-center justify-end mt-4">
        <button className="bg-pink-800 px-3 py-1 rounded-2xl" onClick={()=>close()}>{messageAction}</button>
      </div>
    </div>
  </div>      
  ) 
}

export default Notify
