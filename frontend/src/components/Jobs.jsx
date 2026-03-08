import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Zap,
  LogOut,
  LayoutDashboard,
  Briefcase,
  ExternalLink,
  Search,
  Building2,
  MapPin,
  Loader2,
} from "lucide-react";
import "./../styles/jobs.css";

// ── Job Card ──────────────────────────────────────────────────────────────────
function JobCard({ job, index }) {
  return (
    <div className="jb-card" style={{ animationDelay: `${index * 0.05}s` }}>
      <div className="jb-card-top">
        <div className="jb-company-avatar">{job.company.charAt(0)}</div>
        <span className="jb-type-badge">{job.type}</span>
      </div>
      <div className="jb-card-body">
        <h3 className="jb-job-title">{job.title}</h3>
        <div className="jb-job-details">
          <span className="jb-detail">
            <Building2 size={13} /> {job.company}
          </span>
          <span className="jb-detail">
            <MapPin size={13} /> {job.location}
          </span>
        </div>
      </div>
      <a
        href={job.url}
        target="_blank"
        rel="noreferrer"
        className="jb-apply-btn"
      >
        Apply on LinkedIn <ExternalLink size={14} />
      </a>
    </div>
  );
}

// ── Main ─────────────────────────────────────────────────────────────────────
export default function Jobs() {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [queryUsed, setQueryUsed] = useState("");

  const backendUrl =
    import.meta.env.VITE_BACKEND_URL || "http://localhost:4000";
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      navigate("/auth");
      return;
    }
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const res = await axios.get(`${backendUrl}/api/jobs/search`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.data.success) {
        setJobs(res.data.jobs);
        setQueryUsed(res.data.queryUsed);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/auth");
  };

  const filtered = jobs.filter(
    (j) =>
      j.title.toLowerCase().includes(search.toLowerCase()) ||
      j.company.toLowerCase().includes(search.toLowerCase()) ||
      j.location.toLowerCase().includes(search.toLowerCase()),
  );

  if (loading) {
    return (
      <div className="jb-load-wrap">
        <Loader2 size={32} color="#10b981" className="jb-spinner" />
        <p className="jb-load-text">Finding jobs based on your skills...</p>
      </div>
    );
  }

  return (
    <div className="jb-page">
      <div className="jb-bg-glow-1" />
      <div className="jb-bg-glow-2" />

      {/* Topbar */}
      <header className="jb-topbar">
        <div className="jb-topbar-inner">
          <div className="jb-topbar-left">
            <div className="bg-[#00A88F] w-8 h-8 rounded-lg flex size-8 items-center justify-center bg-primary">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="size-5 text-primary-foreground"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 2L2 7l10 5 10-5-10-5Z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            </div>
            <span className="jb-logo-text">CareerPilot</span>
          </div>
          <nav className="jb-nav">
            <button
              className="jb-nav-link"
              onClick={() => navigate("/dashboard")}
            >
              <LayoutDashboard size={15} /> Dashboard
            </button>
            <button className="jb-nav-link active">
              <Briefcase size={15} /> Jobs
            </button>
          </nav>
          <button onClick={handleLogout} className="jb-logout-btn">
            <LogOut size={15} /> Logout
          </button>
        </div>
      </header>

      {/* Main */}
      <main className="jb-main">
        <div className="jb-page-header">
          <div>
            <h1 className="jb-page-title">Job Matches</h1>
            <p className="jb-page-subtitle">
              {queryUsed
                ? `Showing jobs for: ${queryUsed}`
                : "Curated opportunities based on your resume skills"}
            </p>
          </div>
          <div className="jb-search-wrap">
            <Search size={16} className="jb-search-icon" />
            <input
              className="jb-search"
              placeholder="Search jobs, companies..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <p className="jb-results-count">
          {filtered.length} {filtered.length === 1 ? "job" : "jobs"} found
        </p>

        {filtered.length === 0 ? (
          <div className="jb-empty">
            <Briefcase size={36} color="#3f3f46" />
            <p>No jobs match your search</p>
          </div>
        ) : (
          <div className="jb-grid">
            {filtered.map((job, i) => (
              <JobCard key={job.id} job={job} index={i} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
