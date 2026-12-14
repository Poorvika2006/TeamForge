import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FolderKanban, Users, Plus, RefreshCw } from "lucide-react";

function MyProjects() {
  const navigate = useNavigate();

  const [createdProjects, setCreatedProjects] = useState([]);
  const [joinedProjects, setJoinedProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  const fetchProjects = async () => {
    try {
      setLoading(true);
      setError("");

      const headers = {
        Authorization: `Bearer ${token}`,
      };

      const [createdResponse, joinedResponse] = await Promise.all([
        fetch("http://localhost:5000/api/projects/my-projects", {
          headers,
        }),
        fetch("http://localhost:5000/api/projects/joined-projects", {
          headers,
        }),
      ]);

      const createdData = await createdResponse.json();
      const joinedData = await joinedResponse.json();

      if (!createdResponse.ok || !joinedResponse.ok) {
        throw new Error("Unable to load your projects.");
      }

      setCreatedProjects(
        Array.isArray(createdData)
          ? createdData
          : createdData.projects || []
      );

      setJoinedProjects(
        Array.isArray(joinedData)
          ? joinedData
          : joinedData.projects || []
      );
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const ProjectCard = ({ project }) => (
    <div
      onClick={() => navigate(`/project/${project._id}`)}
      className="group cursor-pointer rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition hover:-translate-y-1 hover:border-purple-400/50 hover:bg-white/[0.07]"
    >
      <div className="mb-4 flex items-start justify-between">
        <div className="rounded-xl bg-purple-500/15 p-3 text-purple-300">
          <FolderKanban size={22} />
        </div>

        <span className="rounded-full bg-purple-500/15 px-3 py-1 text-xs text-purple-300">
          {project.category || "General"}
        </span>
      </div>

      <h3 className="mb-2 text-xl font-semibold text-white transition group-hover:text-purple-300">
        {project.title}
      </h3>

      <p className="mb-5 line-clamp-3 text-sm leading-6 text-gray-400">
        {project.description}
      </p>

      <div className="mb-5 flex flex-wrap gap-2">
        {(project.requiredSkills || []).slice(0, 4).map((skill, index) => (
          <span
            key={index}
            className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-gray-300"
          >
            {skill}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-white/10 pt-4 text-sm text-gray-400">
        <span className="flex items-center gap-2">
          <Users size={15} />
          {project.members?.length || 0} / {project.teamSize || "—"} members
        </span>

        <span className="font-medium text-purple-300">
          View Details →
        </span>
      </div>
    </div>
  );

  const EmptyState = ({ message }) => (
    <div className="col-span-full rounded-2xl border border-dashed border-white/15 bg-white/[0.02] px-6 py-12 text-center">
      <FolderKanban className="mx-auto mb-4 text-gray-500" size={36} />
      <p className="mb-4 text-gray-400">{message}</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0b1020] text-white">
      <nav className="border-b border-white/10 bg-[#10172a] px-6 py-5">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <h1
            onClick={() => navigate("/dashboard")}
            className="cursor-pointer text-2xl font-bold tracking-tight"
          >
            Team<span className="text-purple-400">Forge</span>
          </h1>

          <button
            onClick={() => navigate("/dashboard")}
            className="rounded-lg border border-white/10 px-4 py-2 text-sm text-gray-300 transition hover:bg-white/10"
          >
            Back to Dashboard
          </button>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-sm font-medium uppercase tracking-widest text-purple-400">
              Your workspace
            </p>
            <h2 className="text-3xl font-bold sm:text-4xl">My Projects</h2>
            <p className="mt-2 text-gray-400">
              Manage the projects you've created and the teams you've joined.
            </p>
          </div>

          <button
            onClick={() => navigate("/create-project")}
            className="flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-5 py-3 font-medium transition hover:bg-purple-500"
          >
            <Plus size={18} />
            Create Project
          </button>
        </div>

        {loading ? (
          <div className="py-20 text-center text-gray-400">
            <RefreshCw className="mx-auto mb-3 animate-spin" size={28} />
            Loading your projects...
          </div>
        ) : error ? (
          <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-5 text-center text-red-300">
            {error}
            <button
              onClick={fetchProjects}
              className="ml-3 underline"
            >
              Try again
            </button>
          </div>
        ) : (
          <>
            <section className="mb-12">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-semibold">Projects Created</h3>
                  <p className="mt-1 text-sm text-gray-400">
                    Projects where you are the creator.
                  </p>
                </div>
                <span className="rounded-full bg-purple-500/15 px-3 py-1 text-sm text-purple-300">
                  {createdProjects.length}
                </span>
              </div>

              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {createdProjects.length > 0 ? (
                  createdProjects.map((project) => (
                    <ProjectCard key={project._id} project={project} />
                  ))
                ) : (
                  <EmptyState message="You haven't created any projects yet." />
                )}
              </div>
            </section>

            <section>
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-semibold">Projects Joined</h3>
                  <p className="mt-1 text-sm text-gray-400">
                    Projects where you are a team member.
                  </p>
                </div>
                <span className="rounded-full bg-blue-500/15 px-3 py-1 text-sm text-blue-300">
                  {joinedProjects.length}
                </span>
              </div>

              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {joinedProjects.length > 0 ? (
                  joinedProjects.map((project) => (
                    <ProjectCard key={project._id} project={project} />
                  ))
                ) : (
                  <EmptyState message="You haven't joined any projects yet." />
                )}
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
}

export default MyProjects;