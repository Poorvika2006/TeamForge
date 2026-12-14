import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserCircle, GraduationCap, Code, Heart, Save, ArrowLeft } from "lucide-react";

function Profile() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [profile, setProfile] = useState(null);
  const [skills, setSkills] = useState("");
  const [interests, setInterests] = useState("");
  const [bio, setBio] = useState("");
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/users/profile", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load profile");
        }

        setProfile(data.user);
        setSkills((data.user.skills || []).join(", "));
        setInterests((data.user.interests || []).join(", "));
        setBio(data.user.bio || "");
      } catch (error) {
        setMessage(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [token]);

  const handleSave = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setMessage("");

      const response = await fetch("http://localhost:5000/api/users/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          skills: skills.split(",").map((item) => item.trim()).filter(Boolean),
          interests: interests.split(",").map((item) => item.trim()).filter(Boolean),
          bio,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Profile update failed");
      }

      setProfile(data.user);
      setEditing(false);
      setMessage("Profile updated successfully!");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0b1020] flex items-center justify-center text-gray-300">
        Loading profile...
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-[#0b1020] flex flex-col items-center justify-center text-white">
        <p className="mb-4 text-red-300">{message || "Profile unavailable."}</p>
        <button onClick={() => navigate("/dashboard")} className="text-purple-300">
          Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0b1020] text-white">
      <nav className="border-b border-white/10 bg-[#10172a] px-6 py-5">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <h1 className="text-2xl font-bold">
            Team<span className="text-purple-400">Forge</span>
          </h1>

          <button
            onClick={() => navigate("/dashboard")}
            className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm text-gray-300 hover:bg-white/10"
          >
            <ArrowLeft size={16} />
            Dashboard
          </button>
        </div>
      </nav>

      <main className="mx-auto max-w-5xl px-6 py-10">
        <div className="mb-8">
          <p className="mb-2 text-sm uppercase tracking-widest text-purple-400">
            Account settings
          </p>
          <h2 className="text-3xl font-bold">My Profile</h2>
          <p className="mt-2 text-gray-400">
            Tell the TeamForge community about yourself and your skills.
          </p>
        </div>

        {message && (
          <div className="mb-6 rounded-xl border border-purple-400/20 bg-purple-500/10 p-4 text-sm text-purple-200">
            {message}
          </div>
        )}

        <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#111a30]">
          <div className="bg-gradient-to-r from-purple-900/50 to-blue-900/30 p-8">
            <div className="flex flex-col items-center gap-5 sm:flex-row">
              <div className="rounded-full bg-purple-500/20 p-5 text-purple-300">
                <UserCircle size={64} />
              </div>

              <div>
                <h3 className="text-2xl font-bold">{profile.name}</h3>
                <p className="mt-1 text-gray-300">{profile.email}</p>
                <p className="mt-2 flex items-center gap-2 text-sm text-gray-400">
                  <GraduationCap size={17} />
                  {profile.college}
                </p>
              </div>
            </div>
          </div>

          <div className="p-8">
            {!editing ? (
              <div className="space-y-8">
                <section>
                  <h4 className="mb-3 flex items-center gap-2 text-lg font-semibold">
                    <Code className="text-purple-400" size={20} />
                    Skills
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {profile.skills?.length ? profile.skills.map((skill, index) => (
                      <span key={index} className="rounded-lg bg-purple-500/15 px-3 py-2 text-sm text-purple-200">
                        {skill}
                      </span>
                    )) : <p className="text-gray-500">No skills added yet.</p>}
                  </div>
                </section>

                <section>
                  <h4 className="mb-3 flex items-center gap-2 text-lg font-semibold">
                    <Heart className="text-pink-400" size={20} />
                    Interests
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {profile.interests?.length ? profile.interests.map((interest, index) => (
                      <span key={index} className="rounded-lg bg-pink-500/15 px-3 py-2 text-sm text-pink-200">
                        {interest}
                      </span>
                    )) : <p className="text-gray-500">No interests added yet.</p>}
                  </div>
                </section>

                <section>
                  <h4 className="mb-3 text-lg font-semibold">About Me</h4>
                  <p className="leading-7 text-gray-400">
                    {profile.bio || "You haven't added a bio yet."}
                  </p>
                </section>

                <button
                  onClick={() => {
                    setMessage("");
                    setEditing(true);
                  }}
                  className="rounded-xl bg-purple-600 px-6 py-3 font-medium transition hover:bg-purple-500"
                >
                  Edit Profile
                </button>
              </div>
            ) : (
              <form onSubmit={handleSave} className="space-y-6">
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-300">
                    Skills
                  </label>
                  <input
                    value={skills}
                    onChange={(e) => setSkills(e.target.value)}
                    placeholder="Java, React, Python, MongoDB"
                    className="w-full rounded-xl border border-white/10 bg-[#0b1020] px-4 py-3 text-white outline-none focus:border-purple-400"
                  />
                  <p className="mt-2 text-xs text-gray-500">
                    Separate each skill with a comma.
                  </p>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-300">
                    Interests
                  </label>
                  <input
                    value={interests}
                    onChange={(e) => setInterests(e.target.value)}
                    placeholder="Web Development, AI, Cybersecurity"
                    className="w-full rounded-xl border border-white/10 bg-[#0b1020] px-4 py-3 text-white outline-none focus:border-purple-400"
                  />
                  <p className="mt-2 text-xs text-gray-500">
                    Separate each interest with a comma.
                  </p>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-300">
                    About Me
                  </label>
                  <textarea
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    rows={5}
                    maxLength={300}
                    placeholder="Write a short introduction about yourself..."
                    className="w-full resize-none rounded-xl border border-white/10 bg-[#0b1020] px-4 py-3 text-white outline-none focus:border-purple-400"
                  />
                  <p className="mt-1 text-right text-xs text-gray-500">
                    {bio.length}/300 characters
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="submit"
                    disabled={saving}
                    className="flex items-center gap-2 rounded-xl bg-purple-600 px-6 py-3 font-medium hover:bg-purple-500 disabled:opacity-50"
                  >
                    <Save size={17} />
                    {saving ? "Saving..." : "Save Changes"}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setSkills((profile.skills || []).join(", "));
                      setInterests((profile.interests || []).join(", "));
                      setBio(profile.bio || "");
                      setEditing(false);
                      setMessage("");
                    }}
                    className="rounded-xl border border-white/10 px-6 py-3 text-gray-300 hover:bg-white/10"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default Profile;