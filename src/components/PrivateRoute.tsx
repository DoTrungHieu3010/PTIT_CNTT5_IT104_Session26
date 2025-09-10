import { Navigate } from "react-router-dom";
import { useState } from "react";
import Account from "./Account";

export default function PrivateRouter() {
  const [isAuth] = useState(true); 
  return (
    isAuth ? <Account /> : <Navigate to="/login" replace />
  )
}
