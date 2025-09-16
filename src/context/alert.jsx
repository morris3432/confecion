"use client"
import React,{ createContext, useState } from "react";
import Notify from "@/components/notify";

export const AlertContext = createContext();

const AlertProvider = ({children}) => {
  const [alert, setAlert] = useState({
    title: "",
    message: "",
    messageAction: "",
    action: false
  });

  return(
    <AlertContext.Provider value={{alert, setAlert}}>
      {children}
      {alert.action && <Notify title={alert.title} message={alert.message} messageAction={alert.messageAction} /> }
    </AlertContext.Provider>
  )
}

export default AlertProvider