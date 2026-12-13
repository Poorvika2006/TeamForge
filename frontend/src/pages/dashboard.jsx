import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }

      try {
        const response = await fetch("http://localhost:5000/api/auth/me", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        const data = await response.json();

        if (!response.ok) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          navigate("/login");
          return;
        }

        setUser(data.user);
      } catch (error) {
        console.error("Error fetching user:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#080816] flex items-center justify-center text-white">
        Loading your workspace...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[#080816] flex items-center justify-center text-white">
        Unable to load your profile. Please try logging in again.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080816] text-white">
      <nav className="flex items-center justify-between border-b border-violet-400/10 bg-slate-900/60 px-8 py-5">
        <h1 className="text-2xl font-bold">
          Team<span className="text-violet-500">Forge</span>
        </h1>

        <button
          onClick={handleLogout}
          className="rounded-lg bg-violet-600 px-5 py-2 font-semibold transition hover:bg-violet-500"
        >
          Logout
        </button>
      </nav>

      <main className="mx-auto max-w-7xl px-8 py-16">
        <div className="mb-12">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-violet-400">
            Your Workspace
          </p>

          <h2 className="text-4xl font-bold">
            Welcome back, {user.name}!
          </h2>

          <p className="mt-4 text-slate-400">
            Ready to collaborate, create and build something amazing?
          </p>
        </div>
        <div className="mt-8 flex flex-wrap gap-4">
  <button
    onClick={() => navigate("/create-project")}
    className="rounded-xl bg-violet-600 px-7 py-3 font-semibold text-white shadow-lg shadow-violet-900/30 transition hover:bg-violet-500"
  >
    + Create a Project
  </button>

  <button
    onClick={() => navigate("/explore-projects")}
    className="rounded-xl border border-violet-400/30 px-7 py-3 font-semibold text-violet-300 transition hover:border-violet-400 hover:bg-violet-500/10"
  >
    Explore Projects
  </button>
</div>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-violet-400/20 bg-slate-900/70 p-7 transition hover:border-violet-400/50">
            <h3 className="text-xl font-semibold text-violet-400">
              Explore Projects
            </h3>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              Discover exciting projects and find opportunities to collaborate.
            </p>
          </div>

          <div className="rounded-2xl border border-violet-400/20 bg-slate-900/70 p-7 transition hover:border-violet-400/50">
            <h3 className="text-xl font-semibold text-violet-400">
              Find Teammates
            </h3>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              Connect with students who share your interests and technical skills.
            </p>
          </div>

          <div className="rounded-2xl border border-violet-400/20 bg-slate-900/70 p-7 transition hover:border-violet-400/50">
            <h3 className="text-xl font-semibold text-violet-400">
              My Profile
            </h3>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              Manage your account, skills and collaboration interests.
            </p>
          </div>
        </div>

        <div className="mt-12 rounded-2xl border border-violet-400/20 bg-slate-900/70 p-8">
          <h3 className="mb-6 text-xl font-semibold">
            Account Information
          </h3>

          <div className="space-y-4 text-slate-300">
            <p>
              <span className="text-slate-500">Name:</span> {user.name}
            </p>

            <p>
              <span className="text-slate-500">Email:</span> {user.email}
            </p>

            <p>
              <span className="text-slate-500">College:</span> {user.college}
            </p>

            <p>
              <span className="text-slate-500">Skills:</span>{" "}
              {user.skills?.join(", ") || "Not added"}
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;