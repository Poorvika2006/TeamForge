import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function ManageRequests() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [project, setProject] = useState(null);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [processingId, setProcessingId] = useState("");

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchRequests = async () => {
      if (!token) {
        navigate("/login");
        return;
      }

      try {
        const [projectResponse, requestResponse] = await Promise.all([
          fetch(`http://localhost:5000/api/projects/${id}`, {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }),

          fetch(`http://localhost:5000/api/projects/${id}/join-requests`, {
            headers: {
              Authorization: `Bearer ${token}`
            }
          })
        ]);

        const projectData = await projectResponse.json();
        const requestData = await requestResponse.json();

        if (!projectResponse.ok) {
          throw new Error(projectData.message || "Unable to load project.");
        }

        if (!requestResponse.ok) {
          throw new Error(requestData.message || "Unable to load requests.");
        }

        setProject(projectData.project || projectData);
        setRequests(requestData.requests || []);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchRequests();
  }, [id, navigate, token]);

  const handleRequest = async (requestId, status) => {
    setProcessingId(requestId);

    try {
      const response = await fetch(
        `http://localhost:5000/api/projects/${id}/join-requests/${requestId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ status })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to process request.");
      }

      setRequests(previous =>
        previous.filter(request => request._id !== requestId)
      );

    } catch (err) {
      setError(err.message);
    } finally {
      setProcessingId("");
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#080816] text-violet-300">
        Loading requests...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080816] text-white">

      <nav className="flex items-center justify-between border-b border-violet-400/10 bg-slate-900/60 px-8 py-5">
        <h1
          onClick={() => navigate("/dashboard")}
          className="cursor-pointer text-2xl font-bold"
        >
          Team<span className="text-violet-500">Forge</span>
        </h1>

        <button
          onClick={() => navigate(`/project/${id}`)}
          className="rounded-lg border border-violet-400/30 px-5 py-2 text-sm font-semibold text-violet-300 hover:bg-violet-500/10"
        >
          Back to Project
        </button>
      </nav>

      <main className="mx-auto max-w-5xl px-6 py-14">

        <h2 className="text-4xl font-bold">
          Manage Join Requests
        </h2>

        {project && (
          <p className="mt-3 text-slate-400">
            Incoming requests for{" "}
            <span className="font-semibold text-violet-300">
              {project.title}
            </span>
          </p>
        )}

        {error && (
          <div className="mt-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-red-400">
            {error}
          </div>
        )}

        <div className="mt-10 space-y-6">

          {requests.length === 0 ? (
            <div className="rounded-2xl border border-violet-400/20 bg-slate-900/70 p-10 text-center">
              <h3 className="text-xl font-semibold">
                No Pending Requests
              </h3>

              <p className="mt-3 text-slate-400">
                New student join requests will appear here.
              </p>
            </div>
          ) : (
            requests.map(request => (
              <div
                key={request._id}
                className="rounded-2xl border border-violet-400/20 bg-slate-900/70 p-7"
              >

                <div className="flex flex-col justify-between gap-5 md:flex-row">

                  <div>
                    <h3 className="text-xl font-bold text-violet-300">
                      {request.student?.name || "Student"}
                    </h3>

                    <p className="mt-2 text-sm text-slate-400">
                      {request.student?.college || "College not specified"}
                    </p>

                    <p className="mt-1 text-sm text-slate-400">
                      {request.student?.email || ""}
                    </p>
                  </div>

                  <span className="h-fit rounded-full bg-yellow-500/10 px-4 py-2 text-sm text-yellow-400">
                    Pending
                  </span>

                </div>

                <div className="mt-6">
                  <p className="text-sm font-semibold text-slate-300">
                    Skills
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {request.student?.skills?.length > 0 ? (
                      request.student.skills.map((skill, index) => (
                        <span
                          key={index}
                          className="rounded-lg bg-[#111126] px-3 py-2 text-sm text-violet-300"
                        >
                          {skill}
                        </span>
                      ))
                    ) : (
                      <span className="text-sm text-slate-500">
                        No skills listed.
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-6 rounded-xl bg-[#111126] p-4">
                  <p className="text-sm font-semibold text-slate-300">
                    Student's Message
                  </p>

                  <p className="mt-2 leading-7 text-slate-400">
                    {request.message || "No message provided."}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">

                  <button
                    onClick={() => handleRequest(request._id, "accepted")}
                    disabled={processingId === request._id}
                    className="rounded-xl bg-green-600 px-6 py-3 font-semibold transition hover:bg-green-500 disabled:opacity-50"
                  >
                    Accept
                  </button>

                  <button
                    onClick={() => handleRequest(request._id, "rejected")}
                    disabled={processingId === request._id}
                    className="rounded-xl bg-red-600 px-6 py-3 font-semibold transition hover:bg-red-500 disabled:opacity-50"
                  >
                    Reject
                  </button>

                </div>

              </div>
            ))
          )}

        </div>

      </main>
    </div>
  );
}

export default ManageRequests;