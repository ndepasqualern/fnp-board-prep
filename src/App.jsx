import { useState, useCallback } from "react";
import { questions, SPECIALTIES } from "./data/questions";
import { flashcards } from "./data/flashcards";
import { studyGuide } from "./data/studyGuide";

// ── Helpers ─────────────────────────────────────────────────────────────────
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function getDiffColor(d) {
  return d === "easy" ? "#10b981" : d === "medium" ? "#f59e0b" : "#ef4444";
}

// ── Progress Ring ────────────────────────────────────────────────────────────
function ProgressRing({ pct, size = 48, stroke = 4, color }) {
  const r = (size - stroke * 2) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;
  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)", flexShrink: 0 }}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={stroke}/>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={stroke}
        strokeDasharray={circ} strokeDashoffset={offset}
        style={{ transition:"stroke-dashoffset 0.5s ease" }} strokeLinecap="round"/>
    </svg>
  );
}

// ════════════════════════════════════════════════════════════════════════════
//  HOME SCREEN
// ════════════════════════════════════════════════════════════════════════════
function HomeScreen({ onStart, stats }) {
  const [activeMode, setActiveMode] = useState("quiz");

  const totalQ = questions.length;
  const totalF = flashcards.length;
  const answeredQ = Object.keys(stats.quiz || {}).length;
  const answeredF = Object.keys(stats.flash || {}).length;

  const modes = [
    { id:"quiz",  label:"Quiz Mode",       desc:`${totalQ} questions`,     icon:"📝" },
    { id:"flash", label:"Flashcards",      desc:`${totalF} cards`,          icon:"🃏" },
    { id:"guide", label:"Study Guide",     desc:"Reference notes",          icon:"📖" },
  ];

  return (
    <div className="home-screen">
      <div className="hero">
        <div className="hero-badge">FNP Board Prep</div>
        <h1 className="hero-title">Master Your<br/><span className="hero-accent">Boards</span></h1>
        <p className="hero-sub">{totalQ} questions · {totalF} flashcards · 7 specialties</p>
      </div>

      {/* Mode selector */}
      <div className="mode-tabs">
        {modes.map(m => (
          <button key={m.id} className={`mode-tab ${activeMode === m.id ? "active" : ""}`}
            onClick={() => setActiveMode(m.id)}>
            {m.icon} {m.label}
          </button>
        ))}
      </div>

      {/* Specialty grid */}
      <div className="specialty-grid">
        {SPECIALTIES.map(s => {
          const pool = activeMode === "flash" ? flashcards : questions;
          const count = s.id === "all" ? pool.length : pool.filter(q => q.specialty === s.id).length;
          const statKey = activeMode === "flash" ? "flash" : "quiz";
          const done = s.id === "all"
            ? Object.keys(stats[statKey] || {}).length
            : Object.keys(stats[statKey] || {}).filter(id => {
                const q = pool.find(q => q.id === parseInt(id));
                return q && q.specialty === s.id;
              }).length;
          const pct = count ? Math.round((done / count) * 100) : 0;

          return (
            <button key={s.id} className="specialty-card" style={{ "--accent": s.color }}
              onClick={() => onStart(s.id, activeMode)}>
              <div className="card-top">
                <span className="card-icon">{s.icon}</span>
                {activeMode !== "guide" && <ProgressRing pct={pct} color={s.color}/>}
              </div>
              <div className="card-label">{s.label}</div>
              <div className="card-meta">
                {activeMode === "guide" ? "Study notes" : `${count} ${activeMode === "flash" ? "cards" : "questions"} · ${pct}%`}
              </div>
            </button>
          );
        })}
      </div>

      {Object.keys(stats.quiz || {}).length > 0 && (
        <button className="reset-btn" onClick={() => onStart("__reset__", activeMode)}>Reset Progress</button>
      )}
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
//  QUIZ SCREEN
// ════════════════════════════════════════════════════════════════════════════
function QuizScreen({ specialtyId, onBack, stats, onUpdateStats }) {
  const specialty = SPECIALTIES.find(s => s.id === specialtyId);
  const pool = specialtyId === "all" ? questions : questions.filter(q => q.specialty === specialtyId);
  const [deck] = useState(() => shuffle(pool));
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showExplain, setShowExplain] = useState(false);
  const [session, setSession] = useState({ correct: 0, incorrect: 0 });
  const [done, setDone] = useState(false);
  const q = deck[idx];

  const handleSelect = (i) => {
    if (selected !== null) return;
    setSelected(i);
    const ok = i === q.correct;
    setSession(p => ({ correct: p.correct + (ok?1:0), incorrect: p.incorrect + (ok?0:1) }));
    onUpdateStats("quiz", q.id, ok);
  };

  const next = () => {
    if (idx + 1 >= deck.length) { setDone(true); return; }
    setIdx(i => i + 1);
    setSelected(null);
    setShowExplain(false);
  };

  const restart = () => window.location.reload();

  if (done) {
    const total = session.correct + session.incorrect;
    const pct = Math.round((session.correct / total) * 100);
    const passed = pct >= 70;
    return (
      <div className="done-screen">
        <button className="back-btn" onClick={onBack}>← Back</button>
        <div className="done-card">
          <div className="done-emoji">{passed ? "🎉" : "📚"}</div>
          <div className="done-title">{passed ? "Excellent Work!" : "Keep Studying!"}</div>
          <div className="done-score" style={{ color: passed ? "#10b981" : "#ef4444" }}>{pct}%</div>
          <div className="done-breakdown">
            <span className="done-correct">✓ {session.correct} correct</span>
            <span className="done-incorrect">✗ {session.incorrect} incorrect</span>
          </div>
          <div className="done-actions">
            <button className="btn-primary" onClick={restart}>Try Again</button>
            <button className="btn-ghost" onClick={onBack}>Change Specialty</button>
          </div>
        </div>
      </div>
    );
  }

  const progress = (idx / deck.length) * 100;
  return (
    <div className="quiz-screen">
      <div className="quiz-header">
        <button className="back-btn" onClick={onBack}>← Back</button>
        <div className="quiz-meta">
          <span style={{ color: specialty.color }}>{specialty.icon} {specialty.label}</span>
          <span className="quiz-counter">{idx + 1} / {deck.length}</span>
        </div>
        <div className="session-score">
          <span className="sc">✓{session.correct}</span>
          <span className="si">✗{session.incorrect}</span>
        </div>
      </div>
      <div className="progress-bar-track">
        <div className="progress-bar-fill" style={{ width:`${progress}%`, background:specialty.color }}/>
      </div>

      <div className="question-card">
        <div className="q-tags">
          <span className="q-tag-specialty" style={{ background:specialty.color+"22", color:specialty.color }}>{specialty.label}</span>
          <span className="q-tag-diff" style={{ color:getDiffColor(q.difficulty) }}>● {q.difficulty}</span>
        </div>
        <p className="question-text">{q.question}</p>
      </div>

      <div className="options-list">
        {q.options.map((opt, i) => {
          let cls = "option-btn";
          if (selected !== null) {
            if (i === q.correct) cls += " correct";
            else if (i === selected) cls += " incorrect";
            else cls += " dimmed";
          }
          return (
            <button key={i} className={cls} onClick={() => handleSelect(i)}>
              <span className="opt-letter">{String.fromCharCode(65+i)}</span>
              <span className="opt-text">{opt}</span>
              {selected !== null && i === q.correct && <span className="opt-check">✓</span>}
              {selected !== null && i === selected && i !== q.correct && <span className="opt-x">✗</span>}
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <div className="explanation-area">
          <button className="explain-toggle" onClick={() => setShowExplain(v=>!v)}>
            {showExplain ? "Hide" : "Show"} Explanation
          </button>
          {showExplain && <div className="explanation-box"><p>{q.explanation}</p></div>}
          <button className="btn-next" style={{ background:specialty.color }} onClick={next}>
            {idx+1 >= deck.length ? "Finish" : "Next →"}
          </button>
        </div>
      )}
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
//  FLASHCARD SCREEN
// ════════════════════════════════════════════════════════════════════════════
function FlashcardScreen({ specialtyId, onBack, stats, onUpdateStats }) {
  const specialty = SPECIALTIES.find(s => s.id === specialtyId);
  const pool = specialtyId === "all" ? flashcards : flashcards.filter(f => f.specialty === specialtyId);
  const [deck] = useState(() => shuffle(pool));
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [session, setSession] = useState({ known: 0, review: 0 });
  const [done, setDone] = useState(false);

  const card = deck[idx];

  const handleAnswer = (known) => {
    setSession(p => ({ known: p.known + (known?1:0), review: p.review + (known?0:1) }));
    onUpdateStats("flash", card.id, known);
    if (idx + 1 >= deck.length) { setDone(true); return; }
    setIdx(i => i+1);
    setFlipped(false);
  };

  if (done) {
    const total = session.known + session.review;
    const pct = Math.round((session.known / total) * 100);
    return (
      <div className="done-screen">
        <button className="back-btn" onClick={onBack}>← Back</button>
        <div className="done-card">
          <div className="done-emoji">{pct >= 70 ? "🎉" : "📚"}</div>
          <div className="done-title">{pct >= 70 ? "Great Session!" : "Keep Reviewing!"}</div>
          <div className="done-score" style={{ color: pct>=70?"#10b981":"#ef4444" }}>{pct}%</div>
          <div className="done-breakdown">
            <span className="done-correct">✓ {session.known} knew it</span>
            <span className="done-incorrect">✗ {session.review} need review</span>
          </div>
          <div className="done-actions">
            <button className="btn-primary" onClick={() => window.location.reload()}>Go Again</button>
            <button className="btn-ghost" onClick={onBack}>Change Specialty</button>
          </div>
        </div>
      </div>
    );
  }

  const progress = (idx / deck.length) * 100;

  return (
    <div className="quiz-screen">
      <div className="quiz-header">
        <button className="back-btn" onClick={onBack}>← Back</button>
        <div className="quiz-meta">
          <span style={{ color:specialty.color }}>{specialty.icon} Flashcards</span>
          <span className="quiz-counter">{idx+1} / {deck.length}</span>
        </div>
        <div className="session-score">
          <span className="sc">✓{session.known}</span>
          <span className="si">✗{session.review}</span>
        </div>
      </div>
      <div className="progress-bar-track">
        <div className="progress-bar-fill" style={{ width:`${progress}%`, background:specialty.color }}/>
      </div>

      <div className="flash-container">
        <div className={`flash-card ${flipped ? "is-flipped" : ""}`} onClick={() => setFlipped(v=>!v)}>
          <div className="flash-face flash-front">
            <div className="flash-label">FRONT — tap to reveal</div>
            <div className="q-tags" style={{ justifyContent:"center", marginBottom:12 }}>
              <span className="q-tag-specialty" style={{ background:specialty.color+"22", color:specialty.color }}>{specialty.label}</span>
              <span className="q-tag-diff" style={{ color:getDiffColor(card.difficulty) }}>● {card.difficulty}</span>
            </div>
            <p className="flash-front-text">{card.front}</p>
          </div>
          <div className="flash-face flash-back">
            <div className="flash-label">ANSWER</div>
            <p className="flash-back-text">{card.back}</p>
          </div>
        </div>

        {flipped && (
          <div className="flash-buttons">
            <button className="flash-btn-review" onClick={() => handleAnswer(false)}>
              ✗ Need Review
            </button>
            <button className="flash-btn-knew" onClick={() => handleAnswer(true)}>
              ✓ Got It
            </button>
          </div>
        )}
        {!flipped && (
          <p className="flash-hint">Tap card to flip</p>
        )}
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
//  STUDY GUIDE SCREEN
// ════════════════════════════════════════════════════════════════════════════
function StudyGuideScreen({ specialtyId, onBack }) {
  const [expandedSection, setExpandedSection] = useState(null);

  const guides = specialtyId === "all" ? studyGuide : studyGuide.filter(g => g.id === specialtyId);

  return (
    <div className="guide-screen">
      <div className="guide-header">
        <button className="back-btn" onClick={onBack}>← Back</button>
        <span className="guide-title">📖 Study Guide</span>
      </div>

      {guides.map(guide => (
        <div key={guide.id} className="guide-specialty-block">
          <div className="guide-specialty-header" style={{ borderColor: guide.color }}>
            <span className="guide-icon">{guide.icon}</span>
            <h2 className="guide-specialty-title" style={{ color: guide.color }}>{guide.title}</h2>
          </div>

          {guide.sections.map((section, si) => {
            const key = `${guide.id}-${si}`;
            const open = expandedSection === key;
            return (
              <div key={si} className="guide-section">
                <button className={`guide-section-header ${open ? "open" : ""}`}
                  onClick={() => setExpandedSection(open ? null : key)}>
                  <span>{section.heading}</span>
                  <span className="guide-chevron">{open ? "▲" : "▼"}</span>
                </button>
                {open && (
                  <ul className="guide-list">
                    {section.content.map((item, ci) => (
                      <li key={ci} className="guide-item">{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
//  APP ROOT
// ════════════════════════════════════════════════════════════════════════════
export default function App() {
  const [screen, setScreen] = useState("home");
  const [activeSpecialty, setActiveSpecialty] = useState(null);
  const [activeMode, setActiveMode] = useState("quiz");

  const [stats, setStats] = useState(() => {
    try { return JSON.parse(localStorage.getItem("fnp_v2_stats") || "{}"); }
    catch { return {}; }
  });

  const saveStats = useCallback((type, id, ok) => {
    setStats(prev => {
      const updated = { ...prev, [type]: { ...(prev[type] || {}), [id]: ok } };
      try { localStorage.setItem("fnp_v2_stats", JSON.stringify(updated)); } catch {}
      return updated;
    });
  }, []);

  const handleStart = (specialtyId, mode) => {
    if (specialtyId === "__reset__") {
      setStats({});
      try { localStorage.removeItem("fnp_v2_stats"); } catch {}
      return;
    }
    setActiveSpecialty(specialtyId);
    setActiveMode(mode);
    setScreen("study");
  };

  return (
    <div className="app-shell">
      {screen === "home" && (
        <HomeScreen stats={stats} onStart={handleStart}/>
      )}
      {screen === "study" && activeMode === "quiz" && (
        <QuizScreen specialtyId={activeSpecialty} stats={stats} onUpdateStats={saveStats} onBack={() => setScreen("home")}/>
      )}
      {screen === "study" && activeMode === "flash" && (
        <FlashcardScreen specialtyId={activeSpecialty} stats={stats} onUpdateStats={saveStats} onBack={() => setScreen("home")}/>
      )}
      {screen === "study" && activeMode === "guide" && (
        <StudyGuideScreen specialtyId={activeSpecialty} onBack={() => setScreen("home")}/>
      )}
    </div>
  );
}
