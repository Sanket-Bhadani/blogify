import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { validateEmail, validatePassword } from "../utils/validators";

export default function Login() {
  const navigate = useNavigate(); // ✅ HERE

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);

    if (emailError || passwordError) {
      setError("Invalid email or password");
      return;
    }

    try {
      setError("");

      const res = await api.post("/auth/login", {
        email,
        password,
      });

      // ✅ store JWT
      localStorage.setItem("token", res.data.token);
      console.log(res.data.token);
      

      // ✅ redirect after login
      navigate("/");
    } catch (err: any) {
      const message =
        err.response?.data?.error ||
        err.response?.data?.message ||
        "Invalid credentials";

      setError(message);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white border border-border rounded-xl p-8">
      <h2 className="text-2xl font-bold mb-6">Login</h2>

      {error && (
        <div className="mb-4 text-sm text-red-600">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Email */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Password */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-primary text-white py-2 rounded-md hover:bg-indigo-600 transition"
        >
          Login
        </button>
      </form>

      <p className="text-sm text-muted mt-4">
        Don’t have an account?{" "}
        <Link to="/signup" className="text-primary hover:underline">
          Sign up now
        </Link>
      </p>
    </div>
  );
}
