import React, { use, useState } from "react";
import { AuthContext } from "../Provider/AuthProvider";

import { Link, useLocation, useNavigate } from "react-router";
import toast from "react-hot-toast";
import { FcGoogle } from "react-icons/fc";

const Login = () => {
  const { logInUser, googleSignIn, resetPassword } = use(AuthContext);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const handleLogin = async (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    try {
      await logInUser(email, password);
      toast.success("Logged in successfully!");
      navigate(from, { replace: true });;
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await googleSignIn();
      toast.success("Logged in with Google!");
      navigate(from, { replace: true });
    } catch (err) {
      toast.error(err.message);
    }
  };
  const handleForgotPassword = () => {
    const email = prompt("Enter your email for password reset:");
    if (!email) return;
    resetPassword(email)
      .then(() => toast.success("Password reset email sent!"))
      .catch((err) => toast.error(err.message));
  };

  return (
    <div className="max-w-md mx-auto mt-20 p-6 border rounded shadow">
      <h2 className="text-2xl font-bold mb-4 text-center text-green-700">
        Login
      </h2>
      <form onSubmit={handleLogin} className="space-y-4">
        <input
          type="email"
          name="email"
          placeholder="Email"
          required
          className="border p-2 w-full"
        />
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Password"
            required
            className="border p-2 w-full"
          />
          <span
            className="absolute right-2 top-2 cursor-pointer text-green-700"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "Hide" : "Show"}
          </span>
        </div>
        <button
          type="submit"
          className="bg-green-700 text-white w-full p-2 rounded"
        >
          Login
        </button>
      </form>

      <div className="flex justify-between mt-2 text-sm text-green-700">
        <button onClick={handleForgotPassword}>Forgot Password?</button>
        <Link to="/register">Sign Up</Link>
      </div>

      <div className="mt-4 text-center">
        <button
          onClick={handleGoogleLogin}
          className="btn  bg-base-100 justify-center join-item w-full"
        >
          <FcGoogle />
          Sign in with Google
        </button>
      </div>
    </div>
  );
};

export default Login;
