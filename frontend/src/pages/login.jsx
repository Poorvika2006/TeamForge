import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });

    setErrors({
      ...errors,
      [name]: "",
      api: ""
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    let newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      setLoading(true);
      setErrors({});

      const response = await fetch(
        "http://localhost:5000/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email: formData.email,
            password: formData.password
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      // Store authentication details
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      // Redirect after successful login
      navigate("/dashboard");

    } catch (error) {
      setErrors({
        api: error.message
      });
    } finally {
      setLoading(false);
    }
  };

  const inputStyle =
    "w-full rounded-lg border border-slate-700 bg-slate-800/80 px-4 py-3 text-white outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20";

  const errorStyle = "mt-2 text-sm text-red-400";

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#080816] px-4 py-12">

      {/* Abstract Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">

        <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-violet-700/30 blur-[120px]"></div>

        <div className="absolute top-1/3 -right-40 h-96 w-96 rounded-full bg-indigo-600/20 blur-[130px]"></div>

        <div className="absolute -bottom-40 left-1/3 h-96 w-96 rounded-full bg-purple-600/20 blur-[120px]"></div>

        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(167,139,250,0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(167,139,250,0.5) 1px, transparent 1px)
            `,
            backgroundSize: "55px 55px"
          }}
        ></div>

        <div className="absolute top-20 right-20 h-40 w-40 rounded-full border border-violet-400/10"></div>

        <div className="absolute top-28 right-28 h-24 w-24 rounded-full border border-violet-400/10"></div>

        <div className="absolute bottom-20 left-16 h-52 w-52 rounded-full border border-indigo-400/10"></div>

      </div>

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md rounded-2xl border border-violet-400/20 bg-slate-900/80 p-8 shadow-[0_0_60px_rgba(139,92,246,0.12)] backdrop-blur-xl">

        {/* Branding */}
        <div className="mb-10 text-center">

          <h1 className="text-4xl font-bold text-white">
            Team<span className="text-violet-500">Forge</span>
          </h1>

          <p className="mt-3 text-slate-400">
            Welcome back! Let's build something amazing.
          </p>

        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-6" noValidate>

          {/* Email */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              College Email
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your college email"
              className={inputStyle}
            />

            {errors.email && (
              <p className={errorStyle}>{errors.email}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className={inputStyle}
            />

            {errors.password && (
              <p className={errorStyle}>{errors.password}</p>
            )}
          </div>

          {/* Forgot Password */}
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => alert("Password recovery will be implemented later.")}
              className="text-sm text-violet-400 transition hover:text-violet-300"
            >
              Forgot Password?
            </button>
          </div>

          {/* API Error */}
          {errors.api && (
            <p className="text-center text-sm text-red-400">
              {errors.api}
            </p>
          )}

          {/* Login Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 py-3 font-semibold text-white shadow-lg shadow-violet-900/30 transition duration-300 hover:scale-[1.02] hover:from-violet-500 hover:to-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Login to TeamForge"}
          </button>

        </form>

        {/* Registration Link */}
        <p className="mt-8 text-center text-sm text-slate-400">
          Don't have an account?{" "}

          <Link
            to="/register"
            className="font-semibold text-violet-400 transition hover:text-violet-300"
          >
            Create Account
          </Link>
        </p>

        {/* Back to Home */}
        <div className="mt-6 text-center">
          <Link
            to="/"
            className="text-sm text-slate-500 transition hover:text-slate-300"
          >
            ← Back to Home
          </Link>
        </div>

      </div>
    </div>
  );
}

export default Login;