import React, { useState, useEffect } from "react";
import { Linkedin } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

export default function AuthPage() {
  const navigate = useNavigate();
  const [token, setToken] = useState("");

  // linkedin auth
  const handleOnClick = () => {
    const params = new URLSearchParams({
      response_type: "code",
      client_id: import.meta.env.VITE_LINKEDIN_CLIENT_ID,
      redirect_uri: "http://localhost:4000/api/linkedin/callback",
      scope: "openid profile email",
    });

    window.location.href = `https://www.linkedin.com/oauth/v2/authorization?${params}`;
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const getTokenFromReq = params.get("token");

    if (getTokenFromReq) {
      localStorage.setItem("token", getTokenFromReq);
    }
  }, []);

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    if (token) {
      // Already logged in, redirect away from login page
      navigate("/dashboard");
    } else if (storedToken && !token) {
      // Token exists in storage but not in state, load it
      setToken(storedToken);
    }
  }, [token, navigate, setToken]);

  // normal auth logic
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const backendUrl =
    import.meta.env.VITE_BACKEND_URL || "http://localhost:4000";

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      if (!isLogin) {
        // Register
        console.log(backendUrl);
        const res = await axios.post(backendUrl + "/api/user/register", {
          name,
          email,
          password,
        });
        if (res.data.success) {
          setToken(res.data.token);
          localStorage.setItem("token", res.data.token);
          toast.success("Account created successfully!");
          navigate("/dashboard");
        } else {
          toast.error(res.data.message);
        }
      } else {
        // Login
        const res = await axios.post(backendUrl + "/api/user/login", {
          email,
          password,
        });
        if (res.data.success) {
          setToken(res.data.token);
          localStorage.setItem("token", res.data.token);
          toast.success("Logged in successfully!");
          navigate("/dashboard");
        } else {
          toast.error(res.data.message);
        }
      }
    } catch (error) {
      toast.error("Something went wrong");
      console.log(error);
    }
  };
  return (
    <div className="min-h-screen bg-linear-to-b from-black via-zinc-950 to-black flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md">
        <div className="bg-zinc-900/70 backdrop-blur-xl border border-zinc-800 rounded-3xl p-8 shadow-2xl">
          {/* Header */}
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-white">
              {isLogin ? "Welcome Back" : "Create Account"}
            </h2>
            <p className="mt-3 text-zinc-400 text-sm">
              {isLogin
                ? "Login to continue your career journey"
                : "Join thousands boosting their careers"}
            </p>
          </div>

          {/* LinkedIn Button */}
          <button
            onClick={handleOnClick}
            className="w-full flex items-center justify-center gap-3 bg-emerald-500 hover:bg-emerald-600 text-black font-semibold py-3 rounded-xl transition-all duration-300 shadow-lg hover:scale-[1.02] cursor-pointer"
          >
            <Linkedin className="w-5 h-5" />
            {isLogin ? "Login with LinkedIn" : "Register with LinkedIn"}
          </button>

          <div className="flex items-center my-6">
            <div className="grow h-px bg-zinc-800" />
            <span className="px-4 text-zinc-500 text-sm">or</span>
            <div className="grow h-px bg-zinc-800" />
          </div>

          {/* Form */}
          <form onSubmit={onSubmitHandler} className="space-y-5">
            {!isLogin && (
              <div>
                <label className="block text-sm text-zinc-400 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500 transition"
                />
              </div>
            )}

            <div>
              <label className="block text-sm text-zinc-400 mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500 transition"
              />
            </div>

            <div>
              <label className="block text-sm text-zinc-400 mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500 transition"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-black font-semibold py-3 rounded-xl transition-all duration-300 shadow-lg hover:scale-[1.02] cursor-pointer"
            >
              {isLogin ? "Login" : "Register"}
            </button>
          </form>

          {/* Toggle */}
          <div className="mt-6 text-center text-sm text-zinc-400">
            {isLogin ? (
              <>
                Don’t have an account?{" "}
                <button
                  onClick={() => setIsLogin(false)}
                  className="text-emerald-400 hover:underline"
                >
                  Register
                </button>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <button
                  onClick={() => setIsLogin(true)}
                  className="text-emerald-400 hover:underline cursor-pointer"
                >
                  Login
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
