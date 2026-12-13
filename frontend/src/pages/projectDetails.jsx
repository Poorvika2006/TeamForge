import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function ProjectDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentUser, setCurrentUser] = useState(null);
const [joinMessage, setJoinMessage] = useState("");
const [joinLoading, setJoinLoading] = useState(false);
const [joinFeedback, setJoinFeedback] = useState("");
  useEffect(() => {
    const fetchProject = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }

      try {
        const response = await fetch(
          `http://localhost:5000/api/projects/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load project details.");
        }

        setProject(data.project || data);
        const userResponse = await fetch(
  "http://localhost:5000/api/auth/me",
  {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }
);

const userData = await userResponse.json();

if (userResponse.ok) {
  setCurrentUser(userData.user);
}
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [id, navigate]);
  const handleJoinRequest = async () => {
  const token = localStorage.getItem("token");

  if (!token) {
    navigate("/login");
    return;
  }

  setJoinLoading(true);
  setJoinFeedback("");

  try {
    const response = await fetch(
      `http://localhost:5000/api/projects/${id}/join`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          message: joinMessage
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Unable to submit join request.");
    }

    setJoinFeedback("success:" + data.message);
    setJoinMessage("");

  } catch (err) {
    setJoinFeedback("error:" + err.message);
  } finally {
    setJoinLoading(false);
  }
};
const isCreator =
  currentUser &&
  project?.createdBy?._id === currentUser._id;

const isMember =
  currentUser &&
  project?.members?.some(member => member._id === currentUser._id);

const isTeamFull =
  project && project.members?.length >= project.teamSize;
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#080816] text-violet-300">
        Loading project details...
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#080816] px-6 text-center text-white">
        <h2 className="text-2xl font-bold">Project Not Found</h2>

        <p className="mt-3 text-slate-400">
          {error || "The requested project could not be found."}
        </p>

        <button
          onClick={() => navigate("/explore-projects")}
          className="mt-6 rounded-xl bg-violet-600 px-6 py-3 font-semibold hover:bg-violet-500"
        >
          Back to Explore Projects
        </button>
      </div>
    );
  }

  const creator =
    project.createdBy && typeof project.createdBy === "object"
      ? project.createdBy
      : null;

  const members = Array.isArray(project.members)
    ? project.members
    : [];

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
          onClick={() => navigate("/explore-projects")}
          className="rounded-lg border border-violet-400/30 px-5 py-2 text-sm font-semibold text-violet-300 transition hover:bg-violet-500/10"
        >
          Back to Projects
        </button>

      </nav>

      <main className="mx-auto max-w-5xl px-6 py-14">

        {/* Project Heading */}
        <div className="mb-10">

          <span className="rounded-full bg-violet-500/10 px-4 py-2 text-sm font-semibold text-violet-300">
            {project.category}
          </span>

          <h2 className="mt-6 text-4xl font-bold leading-tight md:text-5xl">
            {project.title}
          </h2>

          <p className="mt-5 leading-8 text-slate-400">
            Explore the project vision, required technical skills,
            and collaboration opportunities.
          </p>

        </div>

        {/* Project Description */}
        <section className="mb-8 rounded-2xl border border-violet-400/20 bg-slate-900/70 p-8">

          <h3 className="mb-5 text-2xl font-bold text-violet-300">
            About This Project
          </h3>

          <p className="whitespace-pre-line leading-8 text-slate-300">
            {project.description}
          </p>

        </section>

        {/* Project Information */}
        <div className="mb-8 grid gap-6 md:grid-cols-2">

          <section className="rounded-2xl border border-violet-400/20 bg-slate-900/70 p-7">

            <h3 className="mb-5 text-xl font-bold">
              Project Information
            </h3>

            <div className="space-y-5">

              <div>
                <p className="text-sm text-slate-500">
                  Category
                </p>
                <p className="mt-1 font-semibold text-violet-300">
                  {project.category}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">
                  Team Size
                </p>
                <p className="mt-1 font-semibold">
                  {project.teamSize} Members
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">
                  Current Team Members
                </p>
                <p className="mt-1 font-semibold">
                  {members.length}
                </p>
              </div>

            </div>

          </section>

          {/* Creator Information */}
          <section className="rounded-2xl border border-violet-400/20 bg-slate-900/70 p-7">

            <h3 className="mb-5 text-xl font-bold">
              Project Creator
            </h3>

            {creator ? (
              <div className="space-y-4">

                <div>
                  <p className="text-sm text-slate-500">
                    Name
                  </p>
                  <p className="mt-1 font-semibold">
                    {creator.name}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500">
                    College
                  </p>
                  <p className="mt-1 font-semibold">
                    {creator.college || "Not specified"}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500">
                    Email
                  </p>
                  <p className="mt-1 break-all font-semibold text-violet-300">
                    {creator.email || "Not available"}
                  </p>
                </div>

              </div>
            ) : (
              <p className="text-slate-400">
                Creator information is unavailable.
              </p>
            )}

          </section>

        </div>

        {/* Required Skills */}
        <section className="mb-8 rounded-2xl border border-violet-400/20 bg-slate-900/70 p-8">

          <h3 className="mb-5 text-xl font-bold">
            Required Technical Skills
          </h3>

          <div className="flex flex-wrap gap-3">

            {project.requiredSkills?.length > 0 ? (
              project.requiredSkills.map((skill, index) => (
                <span
                  key={index}
                  className="rounded-xl border border-violet-400/20 bg-[#111126] px-4 py-2 text-sm font-medium text-violet-300"
                >
                  {skill}
                </span>
              ))
            ) : (
              <p className="text-slate-400">
                No specific skills listed.
              </p>
            )}

          </div>

        </section>

        {/* Team Members */}
        <section className="mb-8 rounded-2xl border border-violet-400/20 bg-slate-900/70 p-8">

          <h3 className="mb-5 text-xl font-bold">
            Project Team
          </h3>

          {members.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2">

              {members.map((member, index) => (
                <div
                  key={member._id || index}
                  className="rounded-xl border border-violet-400/10 bg-[#111126] p-4"
                >
                  <p className="font-semibold">
                    {member.name || "Team Member"}
                  </p>

                  <p className="mt-1 text-sm text-slate-400">
                    {member.email || ""}
                  </p>
                </div>
              ))}

            </div>
          ) : (
            <p className="text-slate-400">
              No team members are currently listed.
            </p>
          )}

        </section>
        {/* Join Project Section */}
<section className="rounded-2xl border border-violet-400/30 bg-gradient-to-r from-violet-950/50 to-slate-900 p-8 text-center">

  <h3 className="text-2xl font-bold">
    Interested in This Project?
  </h3>

  <p className="mx-auto mt-3 max-w-xl leading-7 text-slate-400">
    Collaborate with other talented students and contribute
    your skills to bring this idea to life.
  </p>
  {isCreator ? (
  <div className="mt-7">
    <p className="font-semibold text-violet-300">
      You are the creator of this project.
    </p>

    <button
      onClick={() => navigate(`/manage-requests/${id}`)}
      className="mt-5 rounded-xl bg-violet-600 px-8 py-3 font-semibold transition hover:bg-violet-500"
    >
      Manage Join Requests
    </button>
  </div>
) : isMember ? (
    <p className="mt-7 font-semibold text-green-400">
      You are already a member of this project!
    </p>
  ) : isTeamFull ? (
    <p className="mt-7 font-semibold text-red-400">
      This project's team is currently full.
    </p>
  ) : (
    <div className="mx-auto mt-7 max-w-xl">

      <textarea
        value={joinMessage}
        onChange={(e) => setJoinMessage(e.target.value)}
        placeholder="Introduce yourself and explain why you'd like to join (optional)..."
        rows="4"
        className="w-full rounded-xl border border-violet-400/20 bg-[#111126] p-4 text-white outline-none placeholder:text-slate-500 focus:border-violet-500"
      />

      <button
        onClick={handleJoinRequest}
        disabled={joinLoading}
        className="mt-5 rounded-xl bg-violet-600 px-8 py-3 font-semibold transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {joinLoading ? "Submitting..." : "Send Join Request"}
      </button>

    </div>
  )}

  {joinFeedback && (
    <p
      className={`mt-5 font-medium ${
        joinFeedback.startsWith("success:")
          ? "text-green-400"
          : "text-red-400"
      }`}
    >
      {joinFeedback.substring(joinFeedback.indexOf(":") + 1)}
    </p>
  )}

</section>

      </main>

    </div>
  );
}

export default ProjectDetails;