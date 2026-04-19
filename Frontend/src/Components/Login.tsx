import React, { useState } from "react";
import { useLoginMutation } from "../Store/Apis/LoginApi";
import { useLazyGetUserByIdQuery } from "../Store/Apis/UserApi";
import Cartoons from "./Reusable/Cartoons";
import LoginOrRegister from "./Reusable/LoginOrRegister";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../Store/store";
import { clearUser, setUser } from "../Store/Slices/UserSlice";
import { useNavigate } from "react-router-dom";
import { mapApiUserToReduxUser } from "../../Utils/Utils";
import "../Styles/Login.css";


export default function Login() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [login] = useLoginMutation();
  const [getUserById] = useLazyGetUserByIdQuery();
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const handleLogin = async (event: React.FormEvent) => {
    event.preventDefault();
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      alert("Please enter your email.");
      return;
    }
    if (!password) {
      alert("Please enter your password.");
      return;
    }
    setLoading(true);
    try {
      const response = await login({ email: trimmedEmail, password }).unwrap();
      localStorage.setItem("token", response.token);
      const userId = Number(response?.user?.id);
      if (!userId || isNaN(userId)) {
        throw new Error("Invalid user ID from login response.");
      }

      const userResponse = await getUserById().unwrap();
      if (!userResponse) {
        throw new Error("Failed to fetch user data.");
      }
      dispatch(clearUser());
      dispatch(setUser(mapApiUserToReduxUser(userResponse)));
      navigate("/Home");
    } catch (err) {
      console.error("Login error:", err);
      alert("Login failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <Cartoons />
      <LoginOrRegister
        title="Welcome Back!"
        subtitle="Please sign in to your account"
        handleSubmit={handleLogin}
        showUsername={false}
        showConfirmPassword={false}
        buttonLabel="Login"
        buttonIcon="➡️"
        promptText="Don't have an account? "
        promptLinkText="Register here"
        promptLink="/register"
        email={email}
        setEmail={setEmail}
        password={password}
        setPassword={setPassword}
        loading={loading}
        setLoading={setLoading}
      />
    </div>
  );
}