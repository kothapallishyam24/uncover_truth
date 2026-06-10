import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { Check, Gauge, HelpCircle, RotateCcw, Scale, Sparkles, Timer, Trophy, X, Zap } from "lucide-react";
import "./styles.css";

const DIFFICULTIES = {
  easy: {
    label: "Easy",
    icon: Sparkles,
    levelIndexes: [0, 1, 2, 8, 9],
    timeMultiplier: 1.35,
    hintPenalty: 5,
    bonusMultiplier: 1,
    summary: "Shorter cases with more breathing room."
  },
  medium: {
    label: "Medium",
    icon: Gauge,
    levelIndexes: [3, 4, 5, 9, 10, 11],
    timeMultiplier: 1,
    hintPenalty: 10,
    bonusMultiplier: 1.25,
    summary: "Balanced puzzles with tighter chains."
  },
  hard: {
    label: "Hard",
    icon: Zap,
    levelIndexes: [6, 7, 11, 12, 13, 14],
    timeMultiplier: 0.75,
    hintPenalty: 15,
    bonusMultiplier: 1.6,
    summary: "Longer chains, less time, bigger rewards."
  }
};

export function evaluateRule(rule, assignments) {
  if (rule.type === "role") {
    const role = assignments[rule.suspect];
    return role ? role === rule.role : null;
  }

  if (rule.type === "atLeastOne") {
    const roles = rule.suspects.map((id) => assignments[id]);
    if (roles.some((role) => !role)) return null;
    return roles.some((role) => role === rule.role);
  }

  return null;
}

export function evaluateStatement(statement, assignments) {
  const speakerRole = assignments[statement.speaker];
  const ruleResult = evaluateRule(statement.rule, assignments);

  if (!speakerRole || ruleResult === null) {
    return { evaluated: false, consistent: null };
  }

  return {
    evaluated: true,
    consistent: speakerRole === "truth" ? ruleResult : !ruleResult
  };
}

export function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  return `${minutes}:${String(rest).padStart(2, "0")}`;
}

function highlight(text) {
  const parts = text.split(/(truth-teller|liar)/gi);
  return parts.map((part, index) => {
    if (/truth-teller/i.test(part))
      return (
        <span className="keyword truth-word" key={index}>
          {part}
        </span>
      );
    if (/liar/i.test(part))
      return (
        <span className="keyword liar-word" key={index}>
          {part}
        </span>
      );
    return part;
  });
}

export function App() {
  const [levels, setLevels] = useState([]);
  const [screen, setScreen] = useState("home");
  const [currentLevel, setCurrentLevel] = useState(0);
  const [assignments, setAssignments] = useState({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [score, setScore] = useState(0);
  const [totalTime, setTotalTime] = useState(0);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [solved, setSolved] = useState(false);
  const [checking, setChecking] = useState(false);
  const [shake, setShake] = useState(false);
  const [difficulty, setDifficulty] = useState("easy");

  const selectedLevels = useMemo(() => {
    const mode = DIFFICULTIES[difficulty];
    return mode.levelIndexes
      .filter((sourceIndex) => levels[sourceIndex])
      .map((sourceIndex) => ({ ...levels[sourceIndex], sourceIndex }));
  }, [levels, difficulty]);

  const difficultyConfig = DIFFICULTIES[difficulty];
  const level = selectedLevels[currentLevel];

  useEffect(() => {
    fetch("/api/levels")
      .then((res) => res.json())
      .then((data) => setLevels(data.levels))
      .catch(() => setFeedback({ type: "fail", title: "API unavailable", body: "Could not load puzzle data." }));
  }, []);

  useEffect(() => {
    if (screen !== "game" || solved || !level) return undefined;
    const timerId = window.setInterval(() => {
      setTimeLeft((value) => {
        if (value <= 1) {
          window.clearInterval(timerId);
          setFeedback({ type: "fail", title: "Time's up", body: "The clock ran out. Use a hint, then keep solving." });
          return 0;
        }
        return value - 1;
      });
    }, 1000);
    return () => window.clearInterval(timerId);
  }, [screen, solved, level, difficulty]);

  const evaluations = useMemo(() => {
    if (!level) return [];
    return level.statements.map((statement) => evaluateStatement(statement, assignments));
  }, [level, assignments]);

  const evaluatedCount = evaluations.filter((item) => item.evaluated).length;
  const validCount = evaluations.filter((item) => item.consistent).length;
  const consistencyPct = evaluatedCount ? Math.round((validCount / evaluatedCount) * 100) : 0;

  function loadLevel(index) {
    const nextLevel = selectedLevels[index];
    const nextAssignments = Object.fromEntries(nextLevel.suspects.map((suspect) => [suspect.id, null]));
    setCurrentLevel(index);
    setAssignments(nextAssignments);
    setTimeLeft(Math.ceil(nextLevel.timeLimit * difficultyConfig.timeMultiplier));
    setSolved(false);
    setFeedback(null);
    setShake(false);
    setScreen("game");
  }

  function startGame(nextDifficulty = difficulty) {
    setDifficulty(nextDifficulty);
    setScore(0);
    setTotalTime(0);
    setHintsUsed(0);
    const mode = DIFFICULTIES[nextDifficulty];
    const firstLevel = { ...levels[mode.levelIndexes[0]], sourceIndex: mode.levelIndexes[0] };
    const nextAssignments = Object.fromEntries(firstLevel.suspects.map((suspect) => [suspect.id, null]));
    setCurrentLevel(0);
    setAssignments(nextAssignments);
    setTimeLeft(Math.ceil(firstLevel.timeLimit * mode.timeMultiplier));
    setSolved(false);
    setFeedback(null);
    setShake(false);
    setScreen("game");
  }

  function setRole(id, role) {
    if (solved) return;
    setAssignments((current) => ({ ...current, [id]: current[id] === role ? null : role }));
    setFeedback(null);
  }

  function showHint() {
    setHintsUsed((value) => value + 1);
    setScore((value) => Math.max(0, value - difficultyConfig.hintPenalty));
    setFeedback({ type: "hint", title: `Hint (-${difficultyConfig.hintPenalty} pts)`, body: level.hint });
  }

  async function checkSolution() {
    if (!level.suspects.every((suspect) => assignments[suspect.id])) {
      setShake(true);
      window.setTimeout(() => setShake(false), 400);
      setFeedback({ type: "fail", title: "Incomplete", body: "Assign every suspect before checking." });
      return;
    }

    setChecking(true);
    try {
      const response = await fetch(`/api/levels/${level.sourceIndex}/check`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ assignments })
      });
      const result = await response.json();

      if (result.correct && result.consistent) {
        const levelScore = Math.round((100 + Math.max(0, timeLeft) * 2) * difficultyConfig.bonusMultiplier);
        setSolved(true);
        setScore((value) => value + levelScore);
        setTotalTime((value) => value + Math.ceil(level.timeLimit * difficultyConfig.timeMultiplier) - timeLeft);
        setFeedback({ type: "win", title: `Solved! +${levelScore} points`, body: result.explanation });
      } else {
        setShake(true);
        window.setTimeout(() => setShake(false), 400);
        setFeedback({
          type: "fail",
          title: "Not quite",
          body: "Some statements contradict your assignment. The red indicators show where the logic breaks."
        });
      }
    } catch {
      setFeedback({ type: "fail", title: "Check failed", body: "The server could not validate the solution." });
    } finally {
      setChecking(false);
    }
  }

  function nextLevel() {
    if (currentLevel < selectedLevels.length - 1) {
      loadLevel(currentLevel + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setScreen("win");
    }
  }

  if (!levels.length) {
    return <main className="loading">Loading puzzles...</main>;
  }

  return (
    <>
      <nav className="topbar">
        <div className="brand">
          <Scale size={18} /> Truth<span>&</span>Lies
        </div>
        <div className="nav-meta">
          <span className="score-pill">{score} pts</span>
          <span className={`timer-pill ${timeLeft <= 20 && screen === "game" ? "urgent" : ""}`}>
            {screen === "game" ? formatTime(timeLeft) : "--:--"}
          </span>
        </div>
      </nav>

      {screen === "home" && (
        <main className="screen home-screen">
          <div className="home-badge">Logic Puzzle Game</div>
          <h1>
            Uncover the <span>Truth & Lies</span>
          </h1>
          <p>
            Suspects make statements about each other. Some tell the truth. Some lie. Find the only consistent
            assignment.
          </p>
          <div className="difficulty-grid" aria-label="Choose difficulty">
            {Object.entries(DIFFICULTIES).map(([key, mode]) => {
              const Icon = mode.icon;
              return (
                <button
                  className={`difficulty-card ${difficulty === key ? "active" : ""}`}
                  key={key}
                  onClick={() => setDifficulty(key)}
                >
                  <Icon size={24} />
                  <strong>{mode.label}</strong>
                  <span>{mode.summary}</span>
                  <em>{mode.levelIndexes.length} levels</em>
                </button>
              );
            })}
          </div>
          <div className="feature-grid">
            <div>
              <Sparkles size={28} />
              <strong>{selectedLevels.length} Levels</strong>
            </div>
            <div>
              <Timer size={28} />
              <strong>Timed</strong>
            </div>
            <div>
              <Trophy size={28} />
              <strong>Scoring</strong>
            </div>
          </div>
          <button className="primary big" onClick={() => startGame(difficulty)}>
            Start Playing
          </button>
        </main>
      )}

      {screen === "game" && level && (
        <main className="screen game-screen">
          <section className="game-layout">
            <div className="game-main">
              <div className="level-tag">
                {difficultyConfig.label} - Level {currentLevel + 1} / {selectedLevels.length}
                <span className="dots">
                  {selectedLevels.map((item, index) => (
                    <span
                      className={`dot ${index < currentLevel ? "done" : ""} ${index === currentLevel ? "active" : ""}`}
                      key={item.id}
                    />
                  ))}
                </span>
              </div>
              <h2>{level.title}</h2>
              <p className="level-desc">{level.desc}</p>

              <div className="label">Suspects</div>
              <div className={`suspects-grid ${shake ? "shake" : ""}`}>
                {level.suspects.map((suspect) => {
                  const role = assignments[suspect.id];
                  return (
                    <article className={`suspect-card ${role || ""}`} key={suspect.id}>
                      <div className="suspect-top">
                        <span className={`avatar ${suspect.av}`}>{suspect.initials}</span>
                        <span>
                          <strong>{suspect.name}</strong>
                          <em>{role ? role.toUpperCase() : "UNASSIGNED"}</em>
                        </span>
                      </div>
                      <div className="toggle-row">
                        <button
                          className={role === "truth" ? "selected truth-btn" : ""}
                          onClick={() => setRole(suspect.id, "truth")}
                        >
                          <Check size={15} /> Truth
                        </button>
                        <button
                          className={role === "liar" ? "selected liar-btn" : ""}
                          onClick={() => setRole(suspect.id, "liar")}
                        >
                          <X size={15} /> Liar
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>

              <div className="statements-panel">
                <header>
                  <span>Statements</span>
                  <span>{evaluatedCount ? `${validCount} / ${evaluatedCount} consistent` : "- / -"}</span>
                </header>
                {level.statements.map((statement, index) => (
                  <div
                    className={`stmt ${evaluations[index]?.consistent === true ? "valid" : ""} ${evaluations[index]?.consistent === false ? "invalid" : ""}`}
                    key={`${statement.speaker}-${index}`}
                  >
                    <span className="stmt-dot" />
                    <span>
                      <em>{statement.speaker.toUpperCase()}</em>
                      <strong>{highlight(statement.text)}</strong>
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <aside className="sidebar">
              <div className="panel rules">
                <h3>The Rules</h3>
                <p>
                  <Check size={16} />{" "}
                  <span>
                    <strong>Truth-teller:</strong> every statement they make is true.
                  </span>
                </p>
                <p>
                  <X size={16} />{" "}
                  <span>
                    <strong>Liar:</strong> every statement they make is false.
                  </span>
                </p>
                {level.constraints?.truthCount && (
                  <p>
                    <Trophy size={16} />{" "}
                    <span>
                      <strong>Level clue:</strong> exactly {level.constraints.truthCount} suspects are truth-tellers.
                    </span>
                  </p>
                )}
                <p>
                  <Gauge size={16} />{" "}
                  <span>
                    <strong>Difficulty:</strong> {difficultyConfig.label} mode changes time, hint cost, and scoring.
                  </span>
                </p>
                <p>
                  <Scale size={16} /> <span>Find the one valid assignment consistent with all statements.</span>
                </p>
              </div>

              <div className="panel">
                <h3>Consistency</h3>
                <div className="bar">
                  <span style={{ width: `${consistencyPct}%` }} />
                </div>
                <p className="mono">
                  {evaluatedCount
                    ? `${consistencyPct}% of evaluated statements consistent`
                    : "Assign suspects to begin"}
                </p>
              </div>

              <div className="actions">
                {!solved && (
                  <button className="primary" onClick={checkSolution} disabled={checking}>
                    {checking ? "Checking..." : "Check solution"}
                  </button>
                )}
                {!solved && (
                  <button className="secondary" onClick={showHint}>
                    <HelpCircle size={16} /> Get a hint
                  </button>
                )}
                {solved && (
                  <button className="next" onClick={nextLevel}>
                    {currentLevel < selectedLevels.length - 1 ? "Next level" : "Finish game"}
                  </button>
                )}
              </div>

              {feedback && (
                <div className={`feedback ${feedback.type}`}>
                  <strong>{feedback.title}</strong>
                  <p>{feedback.body}</p>
                </div>
              )}
            </aside>
          </section>
        </main>
      )}

      {screen === "win" && (
        <main className="screen win-screen">
          <Trophy size={70} />
          <h2>Puzzle Master!</h2>
          <p>You cleared {DIFFICULTIES[difficulty].label} mode.</p>
          <div className="stats">
            <span>
              <strong>{score}</strong>Total score
            </span>
            <span>
              <strong>{totalTime}s</strong>Time used
            </span>
            <span>
              <strong>{hintsUsed}</strong>Hints used
            </span>
          </div>
          <button className="primary big" onClick={() => startGame(difficulty)}>
            <RotateCcw size={17} /> Play again
          </button>
        </main>
      )}
    </>
  );
}

const rootElement = document.getElementById("root");

if (rootElement) {
  createRoot(rootElement).render(<App />);
}
