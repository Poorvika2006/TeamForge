import { useState } from "react";
import { useNavigate } from "react-router-dom";

function CreateProject() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    requiredSkills: "",
    teamSize: "4"
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    const projectData = {
      title: formData.title.trim(),
      description: formData.description.trim(),
      category: formData.category,
      requiredSkills: formData.requiredSkills
        .split(",")
        .map((skill) => skill.trim())
        .filter((skill) => skill !== ""),
      teamSize: Number(formData.teamSize)
    };

    try {
      setLoading(true);

      const response = await fetch("http://localhost:5000/api/projects", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(projectData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to create project.");
      }

      setSuccess("Your project has been created successfully!");

      setFormData({
        title: "",
        description: "",
        category: "",
        requiredSkills: "",
        teamSize: "4"
      });

    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle =
    "w-full rounded-xl border border-violet-400/20 bg-[#111126] px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20";

  return (
    <div className="min-h-screen bg-[#080816] text-white">

      {/* Navigation */}
      <nav className="flex items-center justify-between border-b border-violet-400/10 bg-slate-900/60 px-8 py-5">

        <h1
          onClick={() => navigate("/dashboard")}
          className="cursor-pointer text-2xl font-bold"
        >
          Team<span className="text-violet-500">Forge</span>
        </h1>

        <button
          onClick={() => navigate("/dashboard")}
          className="rounded-lg border border-violet-400/30 px-5 py-2 text-sm font-semibold text-violet-300 transition hover:bg-violet-500/10"
        >
          Back to Dashboard
        </button>

      </nav>

      {/* Main Content */}
      <main className="mx-auto max-w-4xl px-6 py-14">

        <div className="mb-10 text-center">

          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-violet-400">
            Build Something Amazing
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Create a <span className="text-violet-500">Project</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-slate-400">
            Have an exciting idea? Share it with the TeamForge community
            and find talented students to bring it to life.
          </p>

        </div>

        {/* Form Card */}
        <div className="rounded-3xl border border-violet-400/20 bg-slate-900/70 p-7 shadow-2xl shadow-violet-950/20 md:p-10">

          {error && (
            <div className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-6 rounded-xl border border-green-500/30 bg-green-500/10 p-4 text-sm text-green-300">
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-7">

            {/* Project Title */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-200">
                Project Title
              </label>

              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g. AI-Powered Healthcare Platform"
                minLength={3}
                maxLength={100}
                required
                className={inputStyle}
              />
            </div>

            {/* Description */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-200">
                Project Description
              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe your project idea, its objectives and what you aim to build..."
                rows={5}
                minLength={10}
                maxLength={1000}
                required
                className={`${inputStyle} resize-none`}
              />

              <p className="mt-2 text-right text-xs text-slate-500">
                {formData.description.length}/1000 characters
              </p>
            </div>

            {/* Category */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-200">
                Project Category
              </label>

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className={inputStyle}
              >
                <option value="" disabled>
                  Select a category
                </option>

                <option value="Web Development">Web Development</option>
                <option value="Mobile App Development">Mobile App Development</option>
                <option value="Artificial Intelligence">Artificial Intelligence</option>
                <option value="Machine Learning">Machine Learning</option>
                <option value="Data Science">Data Science</option>
                <option value="Cybersecurity">Cybersecurity</option>
                <option value="Internet of Things">Internet of Things</option>
                <option value="Cloud Computing">Cloud Computing</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Required Skills */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-200">
                Required Skills
              </label>

              <input
                type="text"
                name="requiredSkills"
                value={formData.requiredSkills}
                onChange={handleChange}
                placeholder="React, Node.js, Python, MongoDB"
                className={inputStyle}
              />

              <p className="mt-2 text-xs text-slate-500">
                Separate each skill with a comma.
              </p>
            </div>

            {/* Team Size */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-200">
                Team Size
              </label>

              <select
                name="teamSize"
                value={formData.teamSize}
                onChange={handleChange}
                required
                className={inputStyle}
              >
                {[2, 3, 4, 5, 6, 7, 8, 9, 10].map((size) => (
                  <option key={size} value={size}>
                    {size} Members
                  </option>
                ))}
              </select>

              <p className="mt-2 text-xs text-slate-500">
                Choose a team size between 2 and 10 members.
              </p>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-violet-600 py-4 font-bold text-white shadow-lg shadow-violet-900/30 transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Creating Project..." : "Create Project →"}
            </button>

          </form>

        </div>

      </main>

    </div>
  );
}

export default CreateProject;