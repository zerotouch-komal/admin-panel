import React, { createContext, useState, useEffect, useCallback } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [authToken, setAuthToken] = useState(null);
  const [userRole, setUserRole] = useState(null);
  const [userName, setUserName] = useState(null);
  const [userPhone, setUserPhone] = useState(null);

  const navigate = useNavigate();
  let inactivityTimeout;

  const startInactivityTimer = useCallback(() => {
    clearTimeout(inactivityTimeout);
    inactivityTimeout = setTimeout(logout, 60 * 60 * 1000);
  }, []);

  const resetInactivityTimer = useCallback(() => {
    clearTimeout(inactivityTimeout);
    startInactivityTimer();
  }, [startInactivityTimer]);

  const logout = useCallback(() => {
    setAuthToken(null);
    setUserRole(null);
    setUserName(null);
    setUserPhone(null);
    delete axios.defaults.headers.common["Authorization"];
    localStorage.removeItem("tokenData");
    navigate("/login");
  }, [navigate]);

  useEffect(() => {
    const storedTokenData = localStorage.getItem("tokenData");
    if (storedTokenData) {
      const { token, role, expiresAt, user } = JSON.parse(storedTokenData);
      if (expiresAt && new Date(expiresAt) > new Date()) {
        setAuthToken(token);
        setUserRole(role);
        setUserName(user.name);
        setUserPhone(user.userPhone);
        axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
        startInactivityTimer();
      } else {
        console.log("Token expired, removing from local storage...");
        localStorage.removeItem("tokenData");
      }
    }

    const events = ["click", "mousemove", "keydown"];
    events.forEach((event) =>
      window.addEventListener(event, resetInactivityTimer)
    );

    return () => {
      events.forEach((event) =>
        window.removeEventListener(event, resetInactivityTimer)
      );
      clearTimeout(inactivityTimeout);
    };
  }, [resetInactivityTimer, startInactivityTimer]);

  const login = (token, role, user) => {
    if (token && role != null && user) {
      setAuthToken(token);
      setUserRole(role);
      if (user.name && user.mobile) {
        setUserName(user.name);
        setUserPhone(user.mobile);
      }
    } else {
      console.error("Something went wrong!");
      return;
    }
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    const expirationTime = Date.now() + 86400000;
    const tokenData = {
      token: token,
      role: role,
      expiresAt: expirationTime,
      user: user,
    };
    localStorage.setItem("tokenData", JSON.stringify(tokenData));
    startInactivityTimer();
  };

  return (
    <AuthContext.Provider
      value={{ authToken, userRole, userName, userPhone, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export { AuthProvider, AuthContext };
