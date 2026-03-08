import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  FileText,
  TrendingUp,
  Lightbulb,
  Clock,
  LogOut,
  ChevronRight,
  AlertCircle,
  CheckCircle2,
  Upload,
  Star,
  Target,
  Zap,
  X,
} from "lucide-react";

import "./../styles/dashboard.css";

// helper functions
const verdictConfig = {
  "Strong Match": {
    color: "#10b981",
    bg: "rgba(16,185,129,0.12)",
    border: "rgba(16,185,129,0.2)",
    icon: CheckCircle2,
  },
  "Moderate Match": {
    color: "#f59e0b",
    bg: "rgba(245,158,11,0.12)",
    border: "rgba(245,158,11,0.2)",
    icon: Target,
  },
  "Weak Match": {
    color: "#ef4444",
    bg: "rgba(239,68,68,0.12)",
    border: "rgba(239,68,68,0.2)",
    icon: AlertCircle,
  },
};

const fmt = (d) =>
  new Date(d).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

function ScoreRing({ score = 0 }) {
  const [displayed, setDisplayed] = useState(0);
  const radius = 54;
  const circ = 2 * Math.PI * radius;
  const offset = circ - (displayed / 100) * circ;
  const color = score >= 75 ? "#10b981" : score >= 50 ? "#f59e0b" : "#ef4444";

  useEffect(() => {
    let frame;
    const step = () => {
      setDisplayed((prev) => {
        if (prev >= score) return score;
        frame = requestAnimationFrame(step);
        return prev + 1;
      });
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [score]);

  return (
    <svg width="140" height="140" style={{ transform: "rotate(-90deg)" }}>
      <circle
        cx="70"
        cy="70"
        r={radius}
        fill="none"
        stroke="#1a1a1a"
        strokeWidth="12"
      />
      <circle
        cx="70"
        cy="70"
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth="12"
        strokeDasharray={circ}
        strokeDashoffset={offset}
        strokeLinecap="round"
        style={{
          transition: "stroke-dashoffset 0.05s linear",
          filter: `drop-shadow(0 0 8px ${color}66)`,
        }}
      />
      <text
        x="70"
        y="70"
        textAnchor="middle"
        dominantBaseline="central"
        style={{
          transform: "rotate(90deg)",
          transformOrigin: "70px 70px",
          fill: "#fff",
          fontSize: "26px",
          fontWeight: "700",
          fontFamily: "monospace",
        }}
      >
        {displayed}%
      </text>
    </svg>
  );
}

function UploadModal({ onClose, onUpload }) {
  const [file, setFile] = useState(null);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef();

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped && dropped.type === "application/pdf") setFile(dropped);
  };

  return (
    <div
      className="db-modal-overlay"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="db-modal">
        <button className="db-modal-close" onClick={onClose}>
          <X size={14} />
        </button>
        <h2 className="db-modal-title">Upload Resume</h2>
        <p className="db-modal-subtitle">
          PDF only · Max 5MB · We'll analyse it instantly
        </p>

        <div
          className={`db-drop-zone${dragging ? " dragover" : ""}`}
          onClick={() => inputRef.current.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
        >
          <div className="db-drop-icon">
            <Upload size={32} />
          </div>
          {file ? (
            <p className="db-drop-text" style={{ color: "#10b981" }}>
              ✓ {file.name}
            </p>
          ) : (
            <>
              <p className="db-drop-text">Drag & drop your resume here</p>
              <p className="db-drop-hint">or click to browse files</p>
            </>
          )}
          <input
            ref={inputRef}
            type="file"
            accept=".pdf"
            style={{ display: "none" }}
            onChange={(e) => setFile(e.target.files[0])}
          />
        </div>

        <button
          className="db-modal-submit"
          disabled={!file}
          onClick={() => {
            onUpload(file);
            onClose();
          }}
        >
          Analyse Resume
        </button>
      </div>
    </div>
  );
}

// Dashboard
export default function Dashboard() {
  const navigate = useNavigate();
  const [resumeData, setResumeData] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");
  const [userName, setUserName] = useState("User");
  const [showUpload, setShowUpload] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);

  const backendUrl =
    import.meta.env.VITE_BACKEND_URL || "http://localhost:4000";
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      navigate("/auth");
      return;
    }
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await axios.get(`${backendUrl}/api/resume/latest`, {
        headers: { Authorization: `Bearer ${token}` },
        params: { t: Date.now() },
      });
      console.log("latest response:", res.data);
      if (res.data.success) {
        setResumeData(res.data.resume);
        setUserName(res.data.userName || "User");
      }
      const histRes = await axios.get(`${backendUrl}/api/resume/history`, {
        headers: { Authorization: `Bearer ${token}` },
        params: { t: Date.now() },
      });
      if (histRes.data.success) setHistory(histRes.data.resumes);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpload = async (file) => {
    const formData = new FormData();
    formData.append("resume", file);
    setAnalyzing(true); // loading
    try {
      await axios.post(`${backendUrl}/api/resume/saveResume`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });
      await fetchDashboard();
    } catch (err) {
      console.error(err);
    } finally {
      setAnalyzing(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/auth");
  };

  // Mock data fallback
  const display = resumeData || {
    analysis: {
      matchScore: 78,
      verdict: "Moderate Match",
      missingKeywords: ["Docker", "Kubernetes", "GraphQL", "CI/CD", "Redis"],
      suggestions: [
        "Add quantifiable achievements to your experience section",
        "Include a professional summary tailored to the role",
        "Highlight leadership experience with team size and impact",
        "Add certifications relevant to the job description",
      ],
    },
    uploadedAt: new Date().toISOString(),
    resumeURL: "#",
  };

  const verdict = display.analysis?.verdict || "Moderate Match";
  const vCfg = verdictConfig[verdict] || verdictConfig["Moderate Match"];
  const VIcon = vCfg.icon;

  const tabs = [
    { id: "overview", label: "Overview", icon: TrendingUp },
    { id: "suggestions", label: "AI Suggestions", icon: Lightbulb },
    { id: "history", label: "Upload History", icon: Clock },
  ];

  if (loading) {
    return (
      <div className="db-load-wrap">
        <div className="db-spinner" />
        <p className="db-load-text">Loading your dashboard...</p>
      </div>
    );
  }

  return (
    <div className="db-page">
      <div className="db-bg-glow-1" />
      <div className="db-bg-glow-2" />

      {/* ── Topbar ── */}
      <header className="db-topbar">
        <div className="db-topbar-inner">
          <div className="db-topbar-left">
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
            <span className="db-logo-text">CareerPilot</span>
          </div>
          <div className="db-topbar-right">
            <span className="db-greeting">👋 {userName}</span>
            <button onClick={handleLogout} className="db-logout-btn">
              <LogOut size={15} /> Logout
            </button>
          </div>
        </div>
      </header>

      {/* ── Main ── */}
      <main className="db-main">
        {/* Page header with Upload Resume button */}
        <div className="db-page-header">
          <div>
            <h1 className="db-page-title">Your Dashboard</h1>
            <p className="db-page-subtitle">
              AI-powered insights from your latest resume scan
            </p>
          </div>
          <button className="db-upload-btn" onClick={() => setShowUpload(true)}>
            <Upload size={16} />
            Upload Resume
          </button>
        </div>
        {/* ── Stat Cards ── */}
        <div className="db-stats-grid">
          {/* Score card */}
          <div className="db-card">
            <div className="db-card-inner">
              <p className="db-card-label">Resume Score</p>
              <div className="db-score-row">
                <ScoreRing score={display.analysis?.matchScore || 0} />
                <div>
                  <div
                    className="db-verdict-badge"
                    style={{
                      background: vCfg.bg,
                      border: `1px solid ${vCfg.border}`,
                    }}
                  >
                    <VIcon size={13} color={vCfg.color} />
                    <span style={{ color: vCfg.color }}>{verdict}</span>
                  </div>
                  <p className="db-scan-date">
                    Last scanned {fmt(display.uploadedAt)}
                  </p>
                  {display.resumeURL && display.resumeURL !== "#" && (
                    <a
                      href={display.resumeURL}
                      target="_blank"
                      rel="noreferrer"
                      className="db-view-link"
                    >
                      View Resume <ChevronRight size={13} />
                    </a>
                  )}
                </div>
              </div>
            </div>
            <div className="db-card-glow" />
          </div>

          {/* Missing keywords card */}
          <div className="db-card">
            <p className="db-card-label">Missing Keywords</p>
            <p className="db-card-big-num">
              {display.analysis?.missingKeywords?.length || 0}
            </p>
            <div className="db-keyword-chips">
              {(display.analysis?.missingKeywords || [])
                .slice(0, 5)
                .map((kw) => (
                  <span key={kw} className="db-chip">
                    {kw}
                  </span>
                ))}
              {(display.analysis?.missingKeywords?.length || 0) > 5 && (
                <span className="db-chip-more">
                  +{display.analysis.missingKeywords.length - 5} more
                </span>
              )}
            </div>
          </div>

          {/* Suggestions card */}
          <div className="db-card">
            <p className="db-card-label">AI Suggestions</p>
            <p className="db-card-big-num">
              {display.analysis?.suggestions?.length || 0}
            </p>
            <p style={{ color: "#52525b", fontSize: 13, marginTop: 8 }}>
              improvements identified
            </p>
            <button
              className="db-subtle-btn"
              onClick={() => setActiveTab("suggestions")}
            >
              View all <ChevronRight size={13} />
            </button>
          </div>
        </div>
        {/* ── Tabs ── */}
        <div className="db-tab-bar">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              className={`db-tab${activeTab === id ? " active" : ""}`}
              onClick={() => setActiveTab(id)}
            >
              <Icon size={15} /> {label}
            </button>
          ))}
        </div>
        {/* ── Tab Content ── */}
        <div className="db-tab-content">
          {/* Overview */}
          {activeTab === "overview" && (
            <div>
              <h3 className="db-section-title">Resume Breakdown</h3>
              <div className="db-breakdown-row">
                <span className="db-breakdown-label">Overall Match</span>
                <div className="db-bar-track">
                  <div
                    className="db-bar-fill"
                    style={{ width: `${display.analysis?.matchScore || 0}%` }}
                  />
                </div>
                <span className="db-breakdown-val">
                  {display.analysis?.matchScore || 0}%
                </span>
              </div>

              <h3 className="db-section-title" style={{ marginTop: 28 }}>
                Missing Keywords
              </h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {(display.analysis?.missingKeywords || []).map((kw) => (
                  <span key={kw} className="db-chip-lg">
                    <AlertCircle size={12} color="#ef4444" /> {kw}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Suggestions */}
          {activeTab === "suggestions" && (
            <div>
              <h3 className="db-section-title">AI-Powered Recommendations</h3>
              <div className="db-suggestions-list">
                {(display.analysis?.suggestions || []).map((s, i) => (
                  <div key={i} className="db-suggestion-card">
                    <div className="db-suggestion-num">{i + 1}</div>
                    <p className="db-suggestion-text">{s}</p>
                    <Star size={14} color="#10b981" style={{ flexShrink: 0 }} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* History */}
          {activeTab === "history" && (
            <div>
              <h3 className="db-section-title">Upload History</h3>
              {history.length === 0 ? (
                <div className="db-empty-state">
                  <Upload size={32} color="#3f3f46" />
                  <p className="db-empty-text">No previous uploads found</p>
                </div>
              ) : (
                <div className="db-history-list">
                  {history.map((r, i) => (
                    <div key={r._id || i} className="db-history-row">
                      <div className="db-history-icon">
                        <FileText size={16} color="#10b981" />
                      </div>
                      <div style={{ flex: 1 }}>
                        <p className="db-history-name">
                          Resume Upload #{history.length - i}
                        </p>
                        <p className="db-history-date">{fmt(r.uploadedAt)}</p>
                      </div>
                      <div className="db-history-score">
                        <span
                          className="db-history-score-num"
                          style={{
                            color:
                              r.analysis?.matchScore >= 75
                                ? "#10b981"
                                : r.analysis?.matchScore >= 50
                                  ? "#f59e0b"
                                  : "#ef4444",
                          }}
                        >
                          {r.analysis?.matchScore ?? "—"}%
                        </span>
                        <p className="db-history-verdict">
                          {r.analysis?.verdict || "Pending"}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
        {/* get Job */}
        <div className="flex items-center justify-center">
          <button
            onClick={() => navigate("/jobs")}
            className="border rounded-2xl cursor-pointer text-black bg-[#00A88F] font-bold  p-4 mt-5"
          >
            Find My Job Matches
          </button>
        </div>
      </main>

      {/* ── Upload Modal ── */}
      {showUpload && (
        <UploadModal
          onClose={() => setShowUpload(false)}
          onUpload={handleUpload}
        />
      )}

      {analyzing && (
        <div className="db-modal-overlay">
          <div
            className="db-modal"
            style={{ textAlign: "center", padding: "48px 32px" }}
          >
            <div className="db-spinner" style={{ margin: "0 auto" }} />
            <h3 style={{ color: "#fff", marginTop: 20, fontSize: 18 }}>
              Analysing your resume...
            </h3>
            <p style={{ color: "#52525b", marginTop: 8, fontSize: 13 }}>
              AI is reviewing your resume. This may take 10–20 seconds.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
