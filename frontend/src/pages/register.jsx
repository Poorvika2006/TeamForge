import { useState } from "react";
import { Link } from "react-router-dom";

function Register() {

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    college: "",
    skills: "",
    password: "",
    confirmPassword: ""
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });

    setErrors({
      ...errors,
      [name]: ""
    });

    setSuccess("");
  };

  const validateForm = () => {

    let newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Enter a valid email address";
    }

    if (!formData.college.trim()) {
      newErrors.college = "College name is required";
    }

    if (!formData.skills.trim()) {
      newErrors.skills = "Please enter at least one skill";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (
      !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(formData.password)
    ) {
      newErrors.password =
        "Password must contain 8 characters, uppercase, lowercase and a number";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (
      formData.password !== formData.confirmPassword
    ) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };
const handleSubmit = async (e) => {
    e.preventDefault();

    setSuccess("");
    
    if (!validateForm()) {
        return;
    }

    try {
        const response = await fetch(
            "http://localhost:5000/api/auth/register",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name: formData.fullName,
                    email: formData.email,
                    college: formData.college,
                    skills: formData.skills,
                    password: formData.password
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Registration failed");
        }

        setSuccess("Account created successfully! You can now log in.");

        setFormData({
            fullName: "",
            email: "",
            college: "",
            skills: "",
            password: "",
            confirmPassword: ""
        });

    } catch (error) {
        setErrors({
            ...errors,
            api: error.message
        });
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

      {/* Registration Card */}
      <div className="relative z-10 w-full max-w-lg rounded-2xl border border-violet-400/20 bg-slate-900/80 p-8 shadow-[0_0_60px_rgba(139,92,246,0.12)] backdrop-blur-xl">

        {/* Branding */}
        <div className="mb-8 text-center">

          <h1 className="text-4xl font-bold text-white">
            Team<span className="text-violet-500">Forge</span>
          </h1>

          <p className="mt-3 text-slate-400">
            Create your account and start building together.
          </p>

        </div>

        {/* Registration Form */}
        <form onSubmit={handleSubmit} className="space-y-5" noValidate>

          {/* Full Name */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Full Name
            </label>

            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
              className={inputStyle}
            />

            {errors.fullName && (
              <p className={errorStyle}>{errors.fullName}</p>
            )}
          </div>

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

          {/* College */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              College / University
            </label>

            <input
              type="text"
              name="college"
              value={formData.college}
              onChange={handleChange}
              placeholder="Enter your institution"
              className={inputStyle}
            />

            {errors.college && (
              <p className={errorStyle}>{errors.college}</p>
            )}
          </div>

          {/* Skills */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Skills & Technologies
            </label>

            <input
              type="text"
              name="skills"
              value={formData.skills}
              onChange={handleChange}
              placeholder="e.g. Java, React, Python"
              className={inputStyle}
            />

            {errors.skills && (
              <p className={errorStyle}>{errors.skills}</p>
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
              placeholder="Create a password"
              className={inputStyle}
            />

            {errors.password && (
              <p className={errorStyle}>{errors.password}</p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Confirm Password
            </label>

            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm your password"
              className={inputStyle}
            />

            {errors.confirmPassword && (
              <p className={errorStyle}>
                {errors.confirmPassword}
              </p>
            )}
          </div>

          {/* Success Message */}
          {success && (
            <div className="rounded-lg border border-green-500/30 bg-green-500/10 p-3 text-sm text-green-400">
              {success}
            </div>
          )}
          {errors.api && (
    <p className="text-red-400 text-sm text-center">
        {errors.api}
    </p>
)}
          {/* Submit Button */}
          <button
            type="submit"
            className="w-full rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 py-3 font-semibold text-white shadow-lg shadow-violet-900/30 transition duration-300 hover:scale-[1.02] hover:from-violet-500 hover:to-indigo-500"
          >
            Create Account
          </button>

        </form>

        {/* Login Link */}
        <p className="mt-6 text-center text-sm text-slate-400">
          Already have an account?{" "}

          <Link
            to="/login"
            className="font-semibold text-violet-400 hover:text-violet-300"
          >
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Register;