import React, { useState } from "react";
import Cartoons from "./Reusable/Cartoons";
import LoginOrRegister from "./Reusable/LoginOrRegister";
import { useRegisterUserMutation, useLazyGetUserByEmailQuery } from "../Store/Apis/UserApi";
import { useNavigate } from "react-router-dom";
import "../Styles/Login.css";

export default function Register() {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [registerUser] = useRegisterUserMutation();
  const [getUser] = useLazyGetUserByEmailQuery();
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    const trimmedUsername = username.trim();
    if (!trimmedEmail) {
      alert("Please enter your email.");
      return;
    }
    if (!trimmedUsername) {
      alert("Please enter your username.");
      return;
    }
    if (!password) {
      alert("Please enter your password.");
      return;
    }
    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }
    setLoading(true);
    try {
      const encodedEmail = encodeURIComponent(trimmedEmail);
      const userResponse = await getUser(encodedEmail).unwrap();
      if (userResponse && userResponse.email) {
        alert("User already exists with this email");
        setLoading(false);
        return;
      }
    } catch (err: any) {
      if (err?.status !== 404) {
        console.error("Error checking user existence:", err);
        alert("Registration failed. Please try again.");
        setLoading(false);
        return;
      }
      // If status is 404, user does not exist, proceed to register
    }
    try {
      await registerUser({
        email: trimmedEmail,
        userName: trimmedUsername,
        password: password,
      }).unwrap();
      alert("Registration successful! You can now log in.");
      navigate("/login");
    } catch (registerErr) {
      console.error("Registration error:", registerErr);
      alert("Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <Cartoons />
      <LoginOrRegister
        title="Create Account"
        subtitle="Please fill in the details to register"
        handleSubmit={handleRegister}
        showUsername={true}
        showConfirmPassword={true}
        buttonLabel="Register"
        buttonIcon="📝"
        promptText="Already have an account? "
        promptLinkText="Login here"
        promptLink="/login"
        email={email}
        setEmail={setEmail}
        username={username}
        setUsername={setUsername}
        password={password}
        setPassword={setPassword}
        confirmPassword={confirmPassword}
        setConfirmPassword={setConfirmPassword}
        loading={loading}
        setLoading={setLoading}
      />
    </div>
  );
}