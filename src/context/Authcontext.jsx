import { createContext, useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {

  const [loginData, setLoginData] = useState(null);

  const saveLoginData = (loginInfo) => {

    const token = localStorage.getItem("token");

    if (token) {

      const decoded = jwtDecode(token);

      setLoginData(decoded);
    }
  };
    useEffect(() => {
    saveLoginData();
  }, []);

  return (
    <AuthContext.Provider value={{ loginData, saveLoginData }}>
      {children}
    </AuthContext.Provider>
  );
}
