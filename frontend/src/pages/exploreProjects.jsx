import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function ExploreProjects() {
  const navigate = useNavigate();

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [skill, setSkill] = useState("");

  const fetchProjects = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }

      const params = new URLSearchParams();

      if (search.trim()) params.append("search", search.trim());
      if (category) params.append("category", category);
      if (skill.trim()) params.append("skill", skill.trim());

      const response = await fetch(
        `http://localhost:5000/api/projects?${params.toString()}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to fetch projects.");
      }

      setProjects(Array.isArray(data) ? data : data.projects || []);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchProjects();
  };

  const handleReset = () => {
    setSearch("");
    setCategory("");
    setSkill("");
    setTimeout(fetchProjects, 0);
  };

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
          Dashboard
        </button>

      </nav>

      <main className="mx-auto max-w-7xl px-6 py-14">

        {/* Heading */}
        <div className="mb-10">

          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-violet-400">
            Discover Opportunities
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Explore <span className="text-violet-500">Projects</span>
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-slate-400">
            Discover innovative ideas, connect with talented students,
            and find projects that match your skills and interests.
          </p>

        </div>

        {/* Search and Filters */}
        <form
          onSubmit={handleSearch}
          className="mb-10 rounded-2xl border border-violet-400/20 bg-slate-900/70 p-6"
        >

          <div className="grid gap-5 md:grid-cols-3">

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-300">
                Search Projects
              </label>

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by project title..."
                className="w-full rounded-xl border border-violet-400/20 bg-[#111126] px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-violet-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-300">
                Category
              </label>

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border border-violet-400/20 bg-[#111126] px-4 py-3 text-white outline-none focus:border-violet-500"
              >
                <option value="">All Categories</option>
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

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-300">
                Required Skill
              </label>

              <input
                type="text"
                value={skill}
                onChange={(e) => setSkill(e.target.value)}
                placeholder="e.g. React, Python..."
                className="w-full rounded-xl border border-violet-400/20 bg-[#111126] px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-violet-500"
              />
            </div>

          </div>

          <div className="mt-6 flex flex-wrap gap-4">

            <button
              type="submit"
              className="rounded-xl bg-violet-600 px-7 py-3 font-semibold transition hover:bg-violet-500"
            >
              Search Projects
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="rounded-xl border border-violet-400/30 px-7 py-3 font-semibold text-violet-300 transition hover:bg-violet-500/10"
            >
              Reset Filters
            </button>

          </div>

        </form>

        {/* Project Results */}
        <div className="mb-6 flex items-center justify-between">

          <h3 className="text-2xl font-bold">
            Available Projects
          </h3>

          <span className="text-sm text-slate-400">
            {projects.length} Projects Found
          </span>

        </div>

        {loading ? (
          <div className="py-20 text-center text-violet-300">
            Loading projects...
          </div>
        ) : error ? (
          <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-6 text-center text-red-300">
            {error}
          </div>
        ) : projects.length === 0 ? (
          <div className="rounded-2xl border border-violet-400/20 bg-slate-900/70 px-6 py-16 text-center">

            <h3 className="text-xl font-semibold">
              No Projects Found
            </h3>

            <p className="mt-3 text-slate-400">
              No projects match your search. Try changing your filters
              or create a new project.
            </p>

            <button
              onClick={() => navigate("/create-project")}
              className="mt-6 rounded-xl bg-violet-600 px-6 py-3 font-semibold transition hover:bg-violet-500"
            >
              Create a Project
            </button>

          </div>
        ) : (

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {projects.map((project) => (

              <div
                key={project._id}
                className="flex flex-col rounded-2xl border border-violet-400/20 bg-slate-900/70 p-7 transition hover:-translate-y-1 hover:border-violet-400/50 hover:shadow-xl hover:shadow-violet-950/20"
              >

                <div className="mb-4 flex items-start justify-between gap-3">

                  <span className="rounded-full bg-violet-500/10 px-3 py-1 text-xs font-semibold text-violet-300">
                    {project.category}
                  </span>

                  <span className="text-xs text-slate-500">
                    {project.teamSize} Members
                  </span>

                </div>

                <h3 className="text-xl font-bold">
                  {project.title}
                </h3>

                <p className="mt-3 flex-grow text-sm leading-6 text-slate-400">
                  {project.description}
                </p>

                <div className="mt-6">

                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Required Skills
                  </p>

                  <div className="flex flex-wrap gap-2">

                    {project.requiredSkills?.length > 0 ? (
                      project.requiredSkills.map((item, index) => (
                        <span
                          key={index}
                          className="rounded-lg border border-violet-400/20 bg-[#111126] px-3 py-1 text-xs text-violet-300"
                        >
                          {item}
                        </span>
                      ))
                    ) : (
                      <span className="text-sm text-slate-500">
                        No specific skills listed
                      </span>
                    )}

                  </div>

                </div>

                <div className="mt-7 border-t border-violet-400/10 pt-5">

                  <p className="mb-4 text-sm text-slate-400">
                    Created by:{" "}
                    <span className="font-semibold text-slate-200">
                      {project.createdBy?.name || "Unknown"}
                    </span>
                  </p>

                  <button
                    onClick={() => navigate(`/project/${project._id}`)}
                    className="w-full rounded-xl border border-violet-400/30 py-3 font-semibold text-violet-300 transition hover:bg-violet-600 hover:text-white"
                  >
                    View Project →
                  </button>

                </div>

              </div>

            ))}

          </div>

        )}

      </main>

    </div>
  );
}

export default ExploreProjects;