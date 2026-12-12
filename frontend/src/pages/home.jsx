import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-white">
          TeamForge
        </h1>

        <p className="mt-4 text-lg text-violet-300">
          Build Together. Achieve Together.
        </p>

        <Link to="/register">
          <button className="mt-8 rounded-xl bg-violet-600 px-6 py-3 text-white font-semibold hover:bg-violet-700 transition">
            Get Started
          </button>
        </Link>
      </div>
    </div>
  );
}

export default Home;