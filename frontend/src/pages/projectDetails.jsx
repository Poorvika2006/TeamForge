import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  FolderKanban,
  Users,
  UserRound,
  GraduationCap,
  Code2,
  Mail,
  CheckCircle2,
  AlertCircle,
  Send,
  Crown,
} from "lucide-react";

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
              Authorization: `Bearer ${token}`,
            },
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
              Authorization: `Bearer ${token}`,
            },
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
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            message: joinMessage,
          }),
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

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#080816]">
        <div className="text-center">
          <div className="mx-auto mb-4 h-9 w-9 animate-spin rounded-full border-2 border-violet-500/20 border-t-violet-500" />
          <p className="text-sm text-slate-400">
            Loading project details...
          </p>
        </div>
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#080816] px-6 text-center text-white">
        <FolderKanban size={42} className="mb-5 text-slate-600" />

        <h2 className="text-2xl font-bold">Project Not Found</h2>

        <p className="mt-3 max-w-md text-sm leading-6 text-slate-400">
          {error || "The requested project could not be found."}
        </p>

        <button
          onClick={() => navigate("/explore-projects")}
          className="mt-6 rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold transition hover:bg-violet-500"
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

  const members = Array.isArray(project.members) ? project.members : [];

  const isCreator =
    currentUser &&
    project.createdBy?._id === currentUser._id;

  const isMember =
    currentUser &&
    members.some((member) => member._id === currentUser._id);

  const isTeamFull =
    members.length >= project.teamSize;

  const memberPercentage = Math.min(
    (members.length / project.teamSize) * 100,
    100
  );

  const cardClass =
    "rounded-2xl border border-white/[0.07] bg-[#101020] p-5 sm:p-6";

  const labelClass =
    "mb-1.5 text-xs font-medium uppercase tracking-wider text-slate-500";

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
            onClick={() => navigate("/explore-projects")}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-300 transition hover:border-violet-500/50 hover:bg-violet-500/10 hover:text-white"
          >
            <ArrowLeft size={15} />
            Back to Projects
          </button>

        </div>
      </nav>

      <main className="mx-auto max-w-6xl px-5 py-9 sm:px-8 sm:py-12">

        {/* Project Header */}
        <section className="mb-8">

          <div className="mb-4 flex flex-wrap items-center gap-3">
            <span className="rounded-lg border border-violet-500/20 bg-violet-500/[0.08] px-3 py-1.5 text-xs font-semibold text-violet-300">
              {project.category || "General"}
            </span>

            <span className="flex items-center gap-1.5 text-xs text-slate-500">
              <Users size={14} />
              {members.length} / {project.teamSize} Members
            </span>
          </div>

          <h2 className="max-w-4xl text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            {project.title}
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            Explore the project vision, discover the technical requirements,
            and find opportunities to collaborate with other students.
          </p>

          {/* Team Progress */}
          <div className="mt-6 max-w-md">
            <div className="mb-2 flex items-center justify-between text-xs">
              <span className="text-slate-500">Team capacity</span>
              <span className="font-medium text-slate-300">
                {members.length} of {project.teamSize}
              </span>
            </div>

            <div className="h-1.5 overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-violet-500 transition-all"
                style={{ width: `${memberPercentage}%` }}
              />
            </div>
          </div>

        </section>

        {/* About Project */}
        <section className={`${cardClass} mb-5`}>
          <div className="mb-4 flex items-center gap-3">
            <div className="rounded-lg bg-violet-500/10 p-2.5">
              <FolderKanban size={19} className="text-violet-400" />
            </div>

            <h3 className="text-lg font-semibold">
              About This Project
            </h3>
          </div>

          <p className="whitespace-pre-line text-sm leading-7 text-slate-300">
            {project.description}
          </p>
        </section>

        {/* Project and Creator Information */}
        <div className="mb-5 grid gap-5 md:grid-cols-2">

          {/* Project Information */}
          <section className={cardClass}>
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-lg bg-violet-500/10 p-2.5">
                <Code2 size={19} className="text-violet-400" />
              </div>

              <h3 className="text-lg font-semibold">
                Project Information
              </h3>
            </div>

            <div className="space-y-5">

              <div>
                <p className={labelClass}>Category</p>
                <p className="text-sm font-semibold text-violet-300">
                  {project.category || "Not specified"}
                </p>
              </div>

              <div>
                <p className={labelClass}>Maximum Team Size</p>
                <p className="text-sm font-semibold text-slate-200">
                  {project.teamSize} Members
                </p>
              </div>

              <div>
                <p className={labelClass}>Current Team Members</p>
                <p className="text-sm font-semibold text-slate-200">
                  {members.length} Members
                </p>
              </div>

            </div>
          </section>

          {/* Creator Information */}
          <section className={cardClass}>
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-lg bg-violet-500/10 p-2.5">
                <Crown size={19} className="text-violet-400" />
              </div>

              <h3 className="text-lg font-semibold">
                Project Creator
              </h3>
            </div>

            {creator ? (
              <div className="space-y-5">

                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-500/10 text-violet-300">
                    <UserRound size={19} />
                  </div>

                  <div className="min-w-0">
                    <p className={labelClass}>Name</p>
                    <p className="truncate text-sm font-semibold text-slate-200">
                      {creator.name || "Not available"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <GraduationCap
                    size={17}
                    className="mt-0.5 shrink-0 text-slate-500"
                  />

                  <div className="min-w-0">
                    <p className={labelClass}>College</p>
                    <p className="text-sm font-medium text-slate-300">
                      {creator.college || "Not specified"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail
                    size={16}
                    className="mt-0.5 shrink-0 text-slate-500"
                  />

                  <div className="min-w-0">
                    <p className={labelClass}>Email</p>
                    <p className="break-all text-sm font-medium text-violet-300">
                      {creator.email || "Not available"}
                    </p>
                  </div>
                </div>

              </div>
            ) : (
              <p className="text-sm text-slate-400">
                Creator information is unavailable.
              </p>
            )}
          </section>

        </div>

        {/* Required Skills */}
        <section className={`${cardClass} mb-5`}>
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-lg bg-violet-500/10 p-2.5">
              <Code2 size={19} className="text-violet-400" />
            </div>

            <div>
              <h3 className="text-lg font-semibold">
                Required Technical Skills
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Technologies and skills needed for this project.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {project.requiredSkills?.length > 0 ? (
              project.requiredSkills.map((skill, index) => (
                <span
                  key={index}
                  className="rounded-lg border border-slate-700/70 bg-[#17172a] px-3.5 py-2 text-xs font-medium text-violet-300"
                >
                  {skill}
                </span>
              ))
            ) : (
              <p className="text-sm text-slate-500">
                No specific skills listed.
              </p>
            )}
          </div>
        </section>

        {/* Project Team */}
        <section className={`${cardClass} mb-5`}>
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-lg bg-violet-500/10 p-2.5">
              <Users size={19} className="text-violet-400" />
            </div>

            <div>
              <h3 className="text-lg font-semibold">
                Project Team
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Students currently collaborating on this project.
              </p>
            </div>
          </div>

          {members.length > 0 ? (
            <div className="grid gap-3 sm:grid-cols-2">
              {members.map((member, index) => (
                <div
                  key={member._id || index}
                  className="flex min-w-0 items-center gap-3 rounded-xl border border-white/[0.06] bg-[#151526] p-4 transition hover:border-violet-500/20"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-500/10 text-violet-300">
                    <UserRound size={18} />
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-200">
                      {member.name || "Team Member"}
                    </p>

                    <p className="mt-1 truncate text-xs text-slate-500">
                      {member.email || "Email unavailable"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-500">
              No team members are currently listed.
            </p>
          )}
        </section>

        {/* Join Project */}
        <section className="relative overflow-hidden rounded-2xl border border-violet-500/20 bg-gradient-to-br from-[#191333] via-[#111124] to-[#101020] p-6 sm:p-8">

          <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-violet-600/10 blur-3xl" />

          <div className="relative">
            <div className="mb-4 inline-flex rounded-xl border border-violet-500/20 bg-violet-500/10 p-3">
              <Users size={22} className="text-violet-300" />
            </div>

            <h3 className="text-2xl font-bold tracking-tight">
              Interested in This Project?
            </h3>

            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400">
              Collaborate with talented students, share your ideas, and
              contribute your skills to bring this project to life.
            </p>

            {isCreator ? (
              <div className="mt-7">
                <div className="inline-flex items-center gap-2 rounded-lg border border-violet-500/20 bg-violet-500/10 px-4 py-2.5 text-sm font-medium text-violet-300">
                  <Crown size={16} />
                  You are the creator of this project.
                </div>

                <div>
                  <button
                    onClick={() => navigate(`/manage-requests/${id}`)}
                    className="mt-5 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-500"
                  >
                    Manage Join Requests
                    <ArrowUpRight size={16} />
                  </button>
                </div>
              </div>
            ) : isMember ? (
              <div className="mt-7 inline-flex items-center gap-2 rounded-xl border border-green-500/20 bg-green-500/[0.08] px-5 py-3 text-sm font-semibold text-green-400">
                <CheckCircle2 size={18} />
                You are already a member of this project!
              </div>
            ) : isTeamFull ? (
              <div className="mt-7 inline-flex items-center gap-2 rounded-xl border border-red-500/20 bg-red-500/[0.08] px-5 py-3 text-sm font-semibold text-red-400">
                <AlertCircle size={18} />
                This project's team is currently full.
              </div>
            ) : (
              <div className="mt-7 max-w-2xl">
                <label className="mb-2 block text-xs font-semibold text-slate-300">
                  Introduce yourself
                  <span className="ml-1 font-normal text-slate-500">
                    (Optional)
                  </span>
                </label>

                <textarea
                  value={joinMessage}
                  onChange={(e) => setJoinMessage(e.target.value)}
                  placeholder="Tell the project creator why you'd like to join..."
                  rows={4}
                  className="w-full resize-y rounded-xl border border-slate-700/70 bg-[#0c0c1b]/80 px-4 py-3 text-sm leading-6 text-white outline-none transition placeholder:text-slate-500 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/10"
                />

                <button
                  onClick={handleJoinRequest}
                  disabled={joinLoading}
                  className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Send size={15} />
                  {joinLoading ? "Submitting..." : "Send Join Request"}
                </button>
              </div>
            )}

            {joinFeedback && (
              <div
                className={`mt-5 flex items-start gap-2 text-sm font-medium ${
                  joinFeedback.startsWith("success:")
                    ? "text-green-400"
                    : "text-red-400"
                }`}
              >
                {joinFeedback.startsWith("success:") ? (
                  <CheckCircle2 size={17} className="mt-0.5 shrink-0" />
                ) : (
                  <AlertCircle size={17} className="mt-0.5 shrink-0" />
                )}

                <p>
                  {joinFeedback.substring(joinFeedback.indexOf(":") + 1)}
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-12 border-t border-white/[0.06] pt-6 text-center">
          <p className="text-xs text-slate-600">
            TeamForge · Build something meaningful together.
          </p>
        </footer>

      </main>
    </div>
  );
}

export default ProjectDetails;