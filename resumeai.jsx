import { useState, useRef } from "react";

const ANTHROPIC_MODEL = "claude-sonnet-4-20250514";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=DM+Mono:wght@300;400;500&family=DM+Sans:wght@300;400;500&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --ink: #0a0a0a;
    --paper: #f5f0e8;
    --cream: #ede8dc;
    --accent: #c8402a;
    --gold: #b8922a;
    --muted: #7a7468;
    --border: #c8c0b0;
  }

  body { background: var(--paper); color: var(--ink); font-family: 'DM Sans', sans-serif; }

  .app {
    min-height: 100vh;
    background: var(--paper);
    background-image: 
      radial-gradient(ellipse at 20% 0%, rgba(200,64,42,0.06) 0%, transparent 50%),
      radial-gradient(ellipse at 80% 100%, rgba(184,146,42,0.06) 0%, transparent 50%);
  }

  /* HEADER */
  .header {
    border-bottom: 1px solid var(--border);
    padding: 18px 48px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: rgba(245,240,232,0.9);
    backdrop-filter: blur(8px);
    position: sticky;
    top: 0;
    z-index: 100;
  }

  .logo {
    font-family: 'Playfair Display', serif;
    font-size: 22px;
    font-weight: 900;
    letter-spacing: -0.5px;
    color: var(--ink);
  }

  .logo span { color: var(--accent); }

  .badge {
    font-family: 'DM Mono', monospace;
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--muted);
    border: 1px solid var(--border);
    padding: 4px 10px;
    border-radius: 2px;
  }

  /* HERO */
  .hero {
    text-align: center;
    padding: 80px 24px 60px;
    max-width: 700px;
    margin: 0 auto;
  }

  .hero-tag {
    font-family: 'DM Mono', monospace;
    font-size: 10px;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: var(--accent);
    margin-bottom: 20px;
    display: block;
  }

  .hero h1 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(42px, 7vw, 72px);
    font-weight: 900;
    line-height: 1.05;
    color: var(--ink);
    margin-bottom: 20px;
    letter-spacing: -1px;
  }

  .hero h1 em {
    font-style: italic;
    color: var(--accent);
  }

  .hero p {
    font-size: 16px;
    color: var(--muted);
    line-height: 1.7;
    font-weight: 300;
    max-width: 480px;
    margin: 0 auto 40px;
  }

  /* PRICING PILLS */
  .pricing-strip {
    display: flex;
    justify-content: center;
    gap: 12px;
    flex-wrap: wrap;
    margin-bottom: 56px;
  }

  .price-pill {
    font-family: 'DM Mono', monospace;
    font-size: 12px;
    padding: 8px 16px;
    border: 1px solid var(--border);
    border-radius: 40px;
    color: var(--muted);
    background: var(--cream);
  }

  .price-pill.featured {
    background: var(--ink);
    color: var(--paper);
    border-color: var(--ink);
  }

  /* TOOL */
  .tool-container {
    max-width: 960px;
    margin: 0 auto;
    padding: 0 24px 80px;
  }

  .tool-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2px;
    background: var(--border);
    border: 1px solid var(--border);
    border-radius: 4px;
    overflow: hidden;
    margin-bottom: 2px;
  }

  .panel {
    background: var(--paper);
    padding: 28px;
  }

  .panel-label {
    font-family: 'DM Mono', monospace;
    font-size: 10px;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: 14px;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .panel-label::after {
    content: '';
    flex: 1;
    height: 1px;
    background: var(--border);
  }

  textarea {
    width: 100%;
    background: var(--cream);
    border: 1px solid var(--border);
    border-radius: 3px;
    padding: 16px;
    font-family: 'DM Mono', monospace;
    font-size: 12.5px;
    font-weight: 300;
    color: var(--ink);
    resize: vertical;
    line-height: 1.7;
    outline: none;
    transition: border-color 0.2s;
    min-height: 220px;
  }

  textarea:focus { border-color: var(--ink); }
  textarea::placeholder { color: var(--border); }

  .mode-selector {
    display: flex;
    gap: 2px;
    background: var(--border);
    border-radius: 3px;
    overflow: hidden;
    margin-bottom: 16px;
  }

  .mode-btn {
    flex: 1;
    padding: 10px;
    border: none;
    background: var(--cream);
    font-family: 'DM Mono', monospace;
    font-size: 11px;
    letter-spacing: 1px;
    text-transform: uppercase;
    color: var(--muted);
    cursor: pointer;
    transition: all 0.15s;
  }

  .mode-btn.active {
    background: var(--ink);
    color: var(--paper);
  }

  .run-btn {
    width: 100%;
    padding: 18px;
    background: var(--ink);
    color: var(--paper);
    border: none;
    font-family: 'Playfair Display', serif;
    font-size: 18px;
    font-weight: 700;
    font-style: italic;
    cursor: pointer;
    transition: all 0.2s;
    letter-spacing: 0.5px;
    position: relative;
    overflow: hidden;
  }

  .run-btn:disabled {
    background: var(--muted);
    cursor: not-allowed;
  }

  .run-btn:not(:disabled):hover {
    background: var(--accent);
  }

  .run-btn .btn-sub {
    display: block;
    font-family: 'DM Mono', monospace;
    font-size: 10px;
    font-style: normal;
    font-weight: 400;
    letter-spacing: 2px;
    text-transform: uppercase;
    opacity: 0.6;
    margin-top: 2px;
  }

  /* OUTPUT */
  .output-panel {
    background: var(--ink);
    color: var(--paper);
    padding: 28px;
    min-height: 320px;
    position: relative;
    border-radius: 0 0 4px 4px;
  }

  .output-label {
    font-family: 'DM Mono', monospace;
    font-size: 10px;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: rgba(245,240,232,0.4);
    margin-bottom: 20px;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .output-label .dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent);
    animation: pulse 1.5s infinite;
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.3; }
  }

  .output-text {
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    line-height: 1.8;
    color: rgba(245,240,232,0.9);
    white-space: pre-wrap;
  }

  .output-text h2 {
    font-family: 'Playfair Display', serif;
    font-size: 18px;
    color: var(--paper);
    margin: 20px 0 8px;
    font-weight: 700;
  }

  .output-text h3 {
    font-family: 'DM Mono', monospace;
    font-size: 11px;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--gold);
    margin: 16px 0 6px;
  }

  .output-text strong { color: var(--paper); }

  .placeholder-state {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 240px;
    flex-direction: column;
    gap: 12px;
    opacity: 0.3;
  }

  .placeholder-state .big-num {
    font-family: 'Playfair Display', serif;
    font-size: 80px;
    font-weight: 900;
    font-style: italic;
    line-height: 1;
    color: var(--paper);
  }

  .placeholder-state p {
    font-family: 'DM Mono', monospace;
    font-size: 11px;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--paper);
  }

  /* SCORE */
  .score-bar-wrap {
    margin-top: 20px;
    padding-top: 20px;
    border-top: 1px solid rgba(245,240,232,0.1);
  }

  .score-label {
    font-family: 'DM Mono', monospace;
    font-size: 10px;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: rgba(245,240,232,0.4);
    margin-bottom: 8px;
  }

  .score-row {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .score-track {
    flex: 1;
    height: 3px;
    background: rgba(245,240,232,0.1);
    border-radius: 2px;
    overflow: hidden;
  }

  .score-fill {
    height: 100%;
    background: var(--gold);
    border-radius: 2px;
    transition: width 1s ease;
  }

  .score-num {
    font-family: 'Playfair Display', serif;
    font-size: 28px;
    font-weight: 900;
    font-style: italic;
    color: var(--gold);
    min-width: 48px;
    text-align: right;
  }

  /* COPY BTN */
  .copy-btn {
    margin-top: 20px;
    padding: 10px 20px;
    background: transparent;
    border: 1px solid rgba(245,240,232,0.2);
    color: rgba(245,240,232,0.6);
    font-family: 'DM Mono', monospace;
    font-size: 10px;
    letter-spacing: 2px;
    text-transform: uppercase;
    cursor: pointer;
    transition: all 0.2s;
    border-radius: 2px;
  }
  .copy-btn:hover { border-color: var(--paper); color: var(--paper); }

  /* SOCIAL PROOF */
  .proof-strip {
    max-width: 960px;
    margin: 48px auto 0;
    padding: 0 24px;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2px;
  }

  .proof-card {
    background: var(--cream);
    border: 1px solid var(--border);
    padding: 24px;
  }

  .proof-quote {
    font-family: 'Playfair Display', serif;
    font-size: 15px;
    font-style: italic;
    line-height: 1.6;
    color: var(--ink);
    margin-bottom: 14px;
  }

  .proof-author {
    font-family: 'DM Mono', monospace;
    font-size: 10px;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: var(--muted);
  }

  /* LOADING */
  .loading-dots span {
    display: inline-block;
    animation: blink 1.2s infinite;
    font-family: 'DM Mono', monospace;
  }
  .loading-dots span:nth-child(2) { animation-delay: 0.2s; }
  .loading-dots span:nth-child(3) { animation-delay: 0.4s; }

  @keyframes blink {
    0%, 80%, 100% { opacity: 0; }
    40% { opacity: 1; }
  }

  @media (max-width: 640px) {
    .tool-grid { grid-template-columns: 1fr; }
    .header { padding: 14px 20px; }
    .proof-strip { grid-template-columns: 1fr; }
    .hero { padding: 48px 20px 40px; }
  }
`;

const MODES = [
  { id: "optimize", label: "Optimize" },
  { id: "cover", label: "Cover Letter" },
  { id: "score", label: "Score & Fix" },
];

function renderOutput(text) {
  if (!text) return null;
  const lines = text.split('\n');
  return lines.map((line, i) => {
    if (line.startsWith('## ')) return <h2 key={i}>{line.slice(3)}</h2>;
    if (line.startsWith('### ')) return <h3 key={i}>{line.slice(4)}</h3>;
    if (line.startsWith('**') && line.endsWith('**')) return <strong key={i}>{line.slice(2, -2)}<br/></strong>;
    return <span key={i}>{line}{'\n'}</span>;
  });
}

export default function ResumeAI() {
  const [mode, setMode] = useState("optimize");
  const [resume, setResume] = useState("");
  const [jobDesc, setJobDesc] = useState("");
  const [output, setOutput] = useState("");
  const [score, setScore] = useState(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const modeConfig = {
    optimize: {
      resumeLabel: "Your Resume",
      jobLabel: "Job Description (optional)",
      resumePlaceholder: "Paste your resume here — work history, skills, education...",
      jobPlaceholder: "Paste the job description to tailor your resume...",
      prompt: (r, j) => `You are an elite executive resume coach. Analyze and rewrite this resume to be exceptional.

RESUME:
${r}
${j ? `\nTARGET JOB:\n${j}` : ""}

Provide:
## Optimized Resume
[Full rewritten resume with strong action verbs, quantified achievements, ATS-friendly format]

### Key Improvements Made
[List the major changes and why]

### Quick Wins
[3 additional tips to stand out]

Be direct, specific, and impactful. No fluff.`
    },
    cover: {
      resumeLabel: "Your Resume",
      jobLabel: "Job Description (required)",
      resumePlaceholder: "Paste your resume here...",
      jobPlaceholder: "Paste the job description (required for cover letter)...",
      prompt: (r, j) => `You are a master cover letter writer. Write a compelling, personalized cover letter.

RESUME:
${r}

JOB DESCRIPTION:
${j || "General application"}

Write a cover letter that:
## Cover Letter

[Write the full cover letter — hook opening, specific value proposition, cultural fit, strong close]

### Why This Works
[Brief explanation of the strategy used]

Make it human, confident, and memorable. Not generic.`
    },
    score: {
      resumeLabel: "Your Resume",
      jobLabel: "Job Description (optional)",
      resumePlaceholder: "Paste your resume for a detailed audit...",
      jobPlaceholder: "Paste job description for role-specific scoring...",
      prompt: (r, j) => `You are an ATS system and hiring manager combined. Score and audit this resume.

RESUME:
${r}
${j ? `\nTARGET ROLE:\n${j}` : ""}

Provide:
## Resume Score: [X/100]

### ATS Compatibility
[Score and issues]

### Impact & Metrics
[Score and missing quantification]

### Keyword Optimization
[Score and missing keywords]

### Format & Readability
[Score and issues]

## Priority Fixes
[Top 5 specific changes to make immediately, ranked by impact]

## Rewritten Bullet Examples
[Take 3 weak bullets from their resume and rewrite them powerfully]

Give a realistic, honest score. Be specific about what to fix.`
    }
  };

  const cfg = modeConfig[mode];

  async function run() {
    if (!resume.trim()) return;
    setLoading(true);
    setOutput("");
    setScore(null);

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: ANTHROPIC_MODEL,
          max_tokens: 1000,
          messages: [{ role: "user", content: cfg.prompt(resume, jobDesc) }]
        })
      });

      const data = await response.json();
      const text = data.content?.map(b => b.text || "").join("") || "Error getting response.";
      setOutput(text);

      if (mode === "score") {
        const match = text.match(/(\d{1,3})\/100/);
        if (match) setScore(parseInt(match[1]));
      }
    } catch (e) {
      setOutput("Something went wrong. Please try again.");
    }
    setLoading(false);
  }

  function copy() {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        <header className="header">
          <div className="logo">Resume<span>AI</span></div>
          <div className="badge">Powered by Claude</div>
        </header>

        <section className="hero">
          <span className="hero-tag">AI-Powered Career Tools</span>
          <h1>Land the job.<br /><em>Faster.</em></h1>
          <p>Optimize your resume, write cover letters, and score your application against any job — in seconds.</p>
          <div className="pricing-strip">
            <div className="price-pill">Free — 3 uses/day</div>
            <div className="price-pill featured">Pro — ₹299/mo · Unlimited</div>
            <div className="price-pill">Teams — ₹999/mo</div>
          </div>
        </section>

        <div className="tool-container">
          <div className="mode-selector">
            {MODES.map(m => (
              <button key={m.id} className={`mode-btn ${mode === m.id ? 'active' : ''}`} onClick={() => { setMode(m.id); setOutput(""); setScore(null); }}>
                {m.label}
              </button>
            ))}
          </div>

          <div className="tool-grid">
            <div className="panel">
              <div className="panel-label">{cfg.resumeLabel}</div>
              <textarea
                placeholder={cfg.resumePlaceholder}
                value={resume}
                onChange={e => setResume(e.target.value)}
                rows={10}
              />
            </div>
            <div className="panel">
              <div className="panel-label">{cfg.jobLabel}</div>
              <textarea
                placeholder={cfg.jobPlaceholder}
                value={jobDesc}
                onChange={e => setJobDesc(e.target.value)}
                rows={10}
              />
            </div>
          </div>

          <button className="run-btn" onClick={run} disabled={loading || !resume.trim()}>
            {loading ? (
              <span className="loading-dots"><span>·</span><span>·</span><span>·</span></span>
            ) : (
              <>
                {mode === "optimize" && "Optimize My Resume"}
                {mode === "cover" && "Write Cover Letter"}
                {mode === "score" && "Score & Audit"}
              </>
            )}
            <span className="btn-sub">{loading ? "analyzing" : "powered by claude ai"}</span>
          </button>

          <div className="output-panel">
            <div className="output-label">
              {output && <span className="dot" />}
              {loading ? "Analyzing" : output ? "Result" : "Output"}
            </div>

            {!output && !loading && (
              <div className="placeholder-state">
                <div className="big-num">AI</div>
                <p>Paste your resume to begin</p>
              </div>
            )}

            {loading && (
              <div className="placeholder-state">
                <div className="big-num" style={{fontSize: 48}}>···</div>
                <p>Crafting your result</p>
              </div>
            )}

            {output && (
              <>
                <div className="output-text">{renderOutput(output)}</div>
                {score !== null && (
                  <div className="score-bar-wrap">
                    <div className="score-label">Overall Score</div>
                    <div className="score-row">
                      <div className="score-track">
                        <div className="score-fill" style={{width: `${score}%`}} />
                      </div>
                      <div className="score-num">{score}</div>
                    </div>
                  </div>
                )}
                <button className="copy-btn" onClick={copy}>{copied ? "Copied ✓" : "Copy Result"}</button>
              </>
            )}
          </div>
        </div>

        <div className="proof-strip">
          {[
            { q: "Got 3 interviews in one week after using this. The cover letter feature is insane.", a: "Priya S. — Product Manager" },
            { q: "My resume score went from 42 to 87. Landed a 40% salary jump.", a: "Rahul K. — Software Engineer" },
            { q: "I've tried every resume tool. This is the only one that actually sounds like me.", a: "Anika R. — Marketing Lead" },
          ].map((p, i) => (
            <div className="proof-card" key={i}>
              <div className="proof-quote">"{p.q}"</div>
              <div className="proof-author">{p.a}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
