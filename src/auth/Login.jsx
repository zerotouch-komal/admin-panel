import React, { useState, useEffect, useContext, useCallback } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import loginpng from "../assets/login.png";
import { AuthContext } from "./AuthContext";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const BASE_URL = import.meta.env.VITE_BASE_URL;

const PasswordToggle = () => {
  const [visible, setVisibility] = useState(false);

  const Icon = visible ? (
    <FaEyeSlash
      size={20}
      className="cursor-pointer"
      onClick={() => setVisibility(!visible)}
    />
  ) : (
    <FaEye
      size={20}
      className="cursor-pointer"
      onClick={() => setVisibility(!visible)}
    />
  );

  const InputType = visible ? "text" : "password";

  return [InputType, Icon];
};

const Login = () => {
  const [phoneEmail, setPhoneEmail] = useState("");
  const [pass, setPass] = useState("");
  const [phoneEmailError, setPhoneEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [InputType, Icon] = PasswordToggle();

  const submitLogin = useCallback(
    async (e) => {
      if (e) e.preventDefault();
      setPhoneEmailError("");
      setPasswordError("");

      if (!pass) {
        setPasswordError("Password field is empty.");
        return;
      }

      try {
        const { data } = await axios.post(`${BASE_URL}/staff-login`, {
          mobileOrEmail: phoneEmail,
          password: pass,
        });

        if (data.token) {
          login(data.token, data.role, data.user);
          navigate("/");
        } else {
          console.error("Error from server:", data.error);
          if (data.error === "User not found") {
            setPhoneEmailError(
              "User not found. Please check the phone number or email."
            );
          } else if (data.error === "Incorrect password") {
            setPasswordError("Incorrect password. Please try again.");
          } else {
            setPhoneEmailError("An unknown error occurred. Please try again.");
          }
        }
      } catch (error) {
        console.error("Login failed:", error);
        if (error.response) {
          if (error.response.data.error === "User not found") {
            setPhoneEmailError(
              "User not found. Please check the phone number or email."
            );
          } else if (error.response.data.error === "Incorrect password") {
            setPasswordError("Incorrect password. Please try again.");
          } else {
            setPhoneEmailError("An unknown error occurred. Please try again.");
          }
        } else {
          setPhoneEmailError("Network error or server is down.");
        }
      }
    },
    [phoneEmail, pass, login, navigate]
  );

  useEffect(() => {
    const detectKeyDown = (e) => {
      if (e.key === "Enter") {
        submitLogin();
      }
    };

    document.addEventListener("keydown", detectKeyDown);
    return () => {
      document.removeEventListener("keydown", detectKeyDown);
    };
  }, [submitLogin]);

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="rounded-lg shadow-lg p-8 w-full max-w-md bg-white">
        <div className="text-center mb-8">
          <img src={loginpng} alt="Login" className="w-32 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-800">
            Login to Continue
          </h2>
        </div>
        <div className="mb-4">
          <label
            htmlFor="phoneNumber"
            className="block text-gray-700 text-sm font-bold mb-2"
          >
            Phone or Email
          </label>
          <input
            id="phoneNumber"
            type="text"
            className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none ${
              phoneEmailError ? "border-red-500" : ""
            }`}
            placeholder="Enter Phone or Email"
            value={phoneEmail}
            onChange={(e) => setPhoneEmail(e.target.value)}
          />
          {phoneEmailError && (
            <p className="text-red-500 text-xs mt-2">{phoneEmailError}</p>
          )}
        </div>
        <div className="mb-6 relative">
          <label className="block text-gray-700 text-sm font-bold mb-2">
            Password
          </label>
          <div className="password-wrapper relative">
            <input
              id="password"
              type={InputType}
              className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none password-input ${
                passwordError ? "border-red-500" : ""
              }`}
              placeholder="Enter Password"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
            />
            <div className="absolute right-3 top-2 text-gray-600">{Icon}</div>
          </div>
          {passwordError && (
            <p className="text-red-500 text-xs mt-2">{passwordError}</p>
          )}
        </div>
        <div className="flex items-center justify-between mb-10">
          <button
            className="bg-slate-800 text-white font-bold py-2 px-4 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
            onClick={submitLogin}
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
