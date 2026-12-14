import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  RotateCcw,
  ArrowUpRight,
  FolderKanban,
  Users,
  Code2,
  LayoutGrid,
} from "lucide-react";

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
            Authorization: `Bearer ${token}`,
          },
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

  const inputClass =
    "w-full rounded-xl border border-slate-700/70 bg-[#11111f] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 hover:border-slate-600 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/10";

  return (
    <div className="min-h-screen bg-[#080816] text-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-20 border-b border-white/[0.06] bg-[#0b0b1b]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <h1
            onClick={() => navigate("/dashboard")}
            className="cursor-pointer text-xl font-bold tracking-tight sm:text-2xl"
          >
            Team<span className="text-violet-500">Forge</span>
          </h1>

          <button
            onClick={() => navigate("/dashboard")}
            className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-300 transition hover:border-violet-500/50 hover:bg-violet-500/10 hover:text-white"
          >
            Dashboard
          </button>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-5 py-9 sm:px-8 sm:py-12">
        {/* Page Heading */}
        <section className="mb-9">
          <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-violet-400">
            <CompassIcon />
            Discover opportunities
          </div>

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Explore <span className="text-violet-500">Projects</span>
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            Discover innovative ideas, connect with talented students, and
            find projects that match your skills and interests.
          </p>
        </section>

        {/* Search and Filters */}
        <form
          onSubmit={handleSearch}
          className="mb-10 rounded-2xl border border-white/[0.07] bg-[#101020]/90 p-5 shadow-lg shadow-black/10 sm:p-6"
        >
          <div className="mb-5 flex items-center gap-2">
            <Search size={17} className="text-violet-400" />
            <h3 className="text-sm font-semibold text-slate-200">
              Find your next project
            </h3>
          </div>

          <div className="grid gap-4 md:grid-cols-3 md:gap-5">
            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-400">
                Search projects
              </label>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by project title..."
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-400">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className={inputClass}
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
              <label className="mb-2 block text-xs font-semibold text-slate-400">
                Required skill
              </label>
              <input
                type="text"
                value={skill}
                onChange={(e) => setSkill(e.target.value)}
                placeholder="e.g. React, Python..."
                className={inputClass}
              />
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-3 border-t border-white/[0.06] pt-5 sm:flex-row sm:items-center">
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-500"
            >
              <Search size={16} />
              Search Projects
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 px-6 py-3 text-sm font-semibold text-slate-300 transition hover:border-violet-500/50 hover:bg-violet-500/10 hover:text-white"
            >
              <RotateCcw size={15} />
              Reset Filters
            </button>
          </div>
        </form>

        {/* Results Heading */}
        <section>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-xl font-bold tracking-tight sm:text-2xl">
                Available Projects
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Discover projects and find your next collaboration.
              </p>
            </div>

            <span className="rounded-lg border border-slate-700/70 bg-slate-900/70 px-3 py-2 text-xs font-medium text-slate-400">
              {projects.length} {projects.length === 1 ? "Project" : "Projects"} Found
            </span>
          </div>

          {/* Loading */}
          {loading ? (
            <div className="rounded-2xl border border-white/[0.06] bg-[#101020] py-20 text-center">
              <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-2 border-violet-500/20 border-t-violet-500" />
              <p className="text-sm text-slate-400">Loading projects...</p>
            </div>
          ) : error ? (
            <div className="rounded-xl border border-red-500/20 bg-red-500/[0.06] p-5 text-center text-sm text-red-300">
              {error}
            </div>
          ) : projects.length === 0 ? (
            <div className="rounded-2xl border border-white/[0.07] bg-[#101020] px-5 py-16 text-center">
              <FolderKanban
                size={34}
                className="mx-auto mb-4 text-slate-600"
              />

              <h3 className="text-lg font-semibold">No Projects Found</h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-400">
                No projects match your search. Try changing your filters or
                create a new project.
              </p>

              <button
                onClick={() => navigate("/create-project")}
                className="mt-6 rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold transition hover:bg-violet-500"
              >
                Create a Project
              </button>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <article
                  key={project._id}
                  className="group flex h-full flex-col rounded-2xl border border-white/[0.07] bg-[#101020] p-5 transition duration-200 hover:-translate-y-1 hover:border-violet-500/40 hover:bg-[#131326] hover:shadow-xl hover:shadow-violet-950/10 sm:p-6"
                >
                  {/* Card Header */}
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <span className="max-w-[70%] truncate rounded-lg border border-violet-500/15 bg-violet-500/[0.08] px-3 py-1.5 text-xs font-semibold text-violet-300">
                      {project.category || "General"}
                    </span>

                    <span className="flex shrink-0 items-center gap-1.5 text-xs text-slate-500">
                      <Users size={13} />
                      {project.teamSize} Members
                    </span>
                  </div>

                  {/* Project Information */}
                  <h3 className="line-clamp-1 text-lg font-bold tracking-tight text-white transition group-hover:text-violet-200">
                    {project.title}
                  </h3>

                  <p className="mt-3 min-h-[72px] line-clamp-3 text-sm leading-6 text-slate-400">
                    {project.description}
                  </p>

                  {/* Skills */}
                  <div className="mt-5 flex-grow">
                    <div className="mb-3 flex items-center gap-2">
                      <Code2 size={14} className="text-violet-400" />
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        Required Skills
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {project.requiredSkills?.length > 0 ? (
                        project.requiredSkills.map((item, index) => (
                          <span
                            key={index}
                            className="rounded-lg border border-slate-700/70 bg-[#17172a] px-2.5 py-1 text-xs text-slate-300"
                          >
                            {item}
                          </span>
                        ))
                      ) : (
                        <span className="text-xs text-slate-500">
                          No specific skills listed
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="mt-6 border-t border-white/[0.07] pt-4">
                    <p className="mb-4 truncate text-xs text-slate-500">
                      Created by{" "}
                      <span className="font-semibold text-slate-300">
                        {project.createdBy?.name || "Unknown"}
                      </span>
                    </p>

                    <button
                      onClick={() => navigate(`/project/${project._id}`)}
                      className="flex w-full items-center justify-center gap-2 rounded-xl border border-violet-500/30 py-2.5 text-sm font-semibold text-violet-300 transition hover:border-violet-500 hover:bg-violet-600 hover:text-white"
                    >
                      View Project
                      <ArrowUpRight
                        size={16}
                        className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Footer */}
        <footer className="mt-14 border-t border-white/[0.06] pt-6 text-center">
          <p className="text-xs text-slate-600">
            TeamForge · Build something meaningful together.
          </p>
        </footer>
      </main>
    </div>
  );
}

function CompassIcon() {
  return <LayoutGrid size={14} />;
}

export default ExploreProjects;