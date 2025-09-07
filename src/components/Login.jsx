import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Show success message if coming from signup
  const signupSuccess = location.state?.signupSuccess;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:8080/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        throw new Error(await res.text());
      }

      setLoading(false);
      navigate("/home"); // redirect after login
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 px-4 py-6">
      <div className="w-full max-w-md bg-white/30 backdrop-blur-xl rounded-2xl shadow-xl p-8 border border-white/20">
        <h2 className="text-3xl md:text-4xl font-extrabold text-center text-white drop-shadow-lg">
          Welcome Back
        </h2>

        {signupSuccess && (
          <p className="mt-4 text-center text-sm text-green-200 bg-green-500/20 px-4 py-2 rounded-lg">
            Signup successful! Please log in.
          </p>
        )}

        {error && (
          <p className="mt-4 text-center text-sm text-red-200 bg-red-500/20 px-4 py-2 rounded-lg">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          {/* Username */}
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-white mb-1">
              Username
            </label>
            <input
              type="text"
              name="username"
              id="username"
              placeholder="Your username"
              onChange={handleChange}
              value={formData.username}
              className="w-full px-4 py-3 rounded-lg bg-white/70 border border-gray-300 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-white mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              id="password"
              placeholder="••••••••"
              onChange={handleChange}
              value={formData.password}
              className="w-full px-4 py-3 rounded-lg bg-white/70 border border-gray-300 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition"
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition transform disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* Signup Redirect */}
        <p className="mt-6 text-sm text-center text-white/90">
          Don’t have an account?{" "}
          <button
            onClick={() => navigate("/")}
            className="text-yellow-200 hover:underline font-medium"
          >
            Signup
          </button>
        </p>
      </div>
    </div>
  );
}
