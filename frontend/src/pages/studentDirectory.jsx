import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Users, GraduationCap, Code, UserCircle } from "lucide-react";

function StudentDirectory() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [students, setStudents] = useState([]);
  const [skill, setSkill] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchStudents = async (searchSkill = "") => {
    try {
      setLoading(true);
      setError("");

      const endpoint = searchSkill.trim()
        ? `http://localhost:5000/api/users/search?skill=${encodeURIComponent(searchSkill.trim())}`
        : "http://localhost:5000/api/users";

      const response = await fetch(endpoint, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load students.");
      }

      setStudents(data.students || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchStudents(skill);
  };

  return (
    <div className="min-h-screen bg-[#0b1020] text-white">
      <nav className="border-b border-white/10 bg-[#10172a] px-6 py-5">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <h1
            onClick={() => navigate("/dashboard")}
            className="cursor-pointer text-2xl font-bold"
          >
            Team<span className="text-purple-400">Forge</span>
          </h1>

          <button
            onClick={() => navigate("/dashboard")}
            className="rounded-lg border border-white/10 px-4 py-2 text-sm text-gray-300 hover:bg-white/10"
          >
            Back to Dashboard
          </button>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-10">
          <p className="mb-2 text-sm font-medium uppercase tracking-widest text-purple-400">
            Build your network
          </p>
          <h2 className="text-3xl font-bold sm:text-4xl">
            Student Directory
          </h2>
          <p className="mt-2 text-gray-400">
            Discover talented students and find your next project collaborator.
          </p>
        </div>

        <form
          onSubmit={handleSearch}
          className="mb-10 flex flex-col gap-3 sm:flex-row"
        >
          <div className="flex flex-1 items-center gap-3 rounded-xl border border-white/10 bg-[#111a30] px-4">
            <Search className="text-gray-500" size={20} />
            <input
              type="text"
              value={skill}
              onChange={(e) => setSkill(e.target.value)}
              placeholder="Search by skill (e.g. Java, React, Python)"
              className="w-full bg-transparent py-4 text-white outline-none placeholder:text-gray-500"
            />
          </div>

          <button
            type="submit"
            className="rounded-xl bg-purple-600 px-7 py-3 font-medium transition hover:bg-purple-500"
          >
            Search Students
          </button>

          <button
            type="button"
            onClick={() => {
              setSkill("");
              fetchStudents("");
            }}
            className="rounded-xl border border-white/10 px-6 py-3 text-gray-300 transition hover:bg-white/10"
          >
            Clear
          </button>
        </form>

        <div className="mb-6 flex items-center justify-between">
          <div>
            <h3 className="text-xl font-semibold">Explore Students</h3>
            <p className="mt-1 text-sm text-gray-400">
              {students.length} student{students.length !== 1 ? "s" : ""} found
            </p>
          </div>

          <div className="rounded-full bg-purple-500/15 p-3 text-purple-300">
            <Users size={21} />
          </div>
        </div>

        {loading ? (
          <div className="py-20 text-center text-gray-400">
            Loading students...
          </div>
        ) : error ? (
          <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-5 text-center text-red-300">
            {error}
            <button
              onClick={() => fetchStudents(skill)}
              className="ml-3 underline"
            >
              Try again
            </button>
          </div>
        ) : students.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.02] px-6 py-16 text-center">
            <Users className="mx-auto mb-4 text-gray-500" size={40} />
            <h3 className="mb-2 text-lg font-semibold">No students found</h3>
            <p className="text-gray-400">
              Try another skill or clear your search.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {students.map((student) => (
              <div
                key={student._id}
                className="rounded-2xl border border-white/10 bg-[#111a30] p-6 transition hover:-translate-y-1 hover:border-purple-400/40"
              >
                <div className="mb-5 flex items-center gap-4">
                  <div className="rounded-full bg-purple-500/15 p-3 text-purple-300">
                    <UserCircle size={34} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="truncate text-lg font-semibold">
                      {student.name}
                    </h3>
                    <p className="truncate text-sm text-gray-400">
                      {student.email}
                    </p>
                  </div>
                </div>

                <p className="mb-4 flex items-center gap-2 text-sm text-gray-400">
                  <GraduationCap size={17} className="text-purple-400" />
                  {student.college || "College not specified"}
                </p>

                <div className="mb-4">
                  <h4 className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-300">
                    <Code size={16} className="text-purple-400" />
                    Skills
                  </h4>

                  <div className="flex flex-wrap gap-2">
                    {(student.skills || []).length > 0 ? (
                      student.skills.map((item, index) => (
                        <span
                          key={index}
                          className="rounded-lg bg-purple-500/15 px-2.5 py-1 text-xs text-purple-200"
                        >
                          {item}
                        </span>
                      ))
                    ) : (
                      <span className="text-sm text-gray-500">
                        No skills added
                      </span>
                    )}
                  </div>
                </div>

                <div className="mb-5">
                  <h4 className="mb-2 text-sm font-medium text-gray-300">
                    About
                  </h4>
                  <p className="line-clamp-3 text-sm leading-6 text-gray-400">
                    {student.bio || "No introduction available."}
                  </p>
                </div>

                <div className="border-t border-white/10 pt-4">
                  <p className="text-xs text-gray-500">
                    Interests: {(student.interests || []).join(", ") || "Not specified"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default StudentDirectory;