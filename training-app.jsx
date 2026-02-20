import { useState, useEffect, useCallback } from "react";

const FONTS = `
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500;600&display=swap');
`;

const STYLES = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --bg: #0d0d0d;
    --surface: #161616;
    --surface2: #1f1f1f;
    --surface3: #2a2a2a;
    --border: #2e2e2e;
    --accent: #e8ff47;
    --accent2: #ff6b35;
    --text: #f0f0f0;
    --muted: #888;
    --danger: #ff4444;
    --success: #44ff88;
  }
  body { background: var(--bg); color: var(--text); font-family: 'DM Sans', sans-serif; min-height: 100vh; }
  h1,h2,h3,.display { font-family: 'Bebas Neue', sans-serif; letter-spacing: 0.05em; }

  .app { display: flex; flex-direction: column; min-height: 100vh; max-width: 480px; margin: 0 auto; }

  /* NAV */
  .nav { position: sticky; top: 0; z-index: 100; background: var(--bg); border-bottom: 1px solid var(--border); display: flex; }
  .nav-btn { flex: 1; padding: 14px 8px; background: none; border: none; color: var(--muted); font-family: 'DM Sans',sans-serif; font-size: 11px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; cursor: pointer; transition: color .2s; display: flex; flex-direction: column; align-items: center; gap: 4px; }
  .nav-btn.active { color: var(--accent); }
  .nav-btn svg { width: 20px; height: 20px; }
  .nav-indicator { height: 2px; background: var(--accent); transform: scaleX(0); transition: transform .2s; }
  .nav-btn.active .nav-indicator { transform: scaleX(1); }

  /* HEADER */
  .page-header { padding: 24px 16px 12px; }
  .page-header h1 { font-size: 40px; color: var(--text); line-height: 1; }
  .page-header .sub { color: var(--muted); font-size: 13px; margin-top: 4px; }

  /* CONTENT */
  .content { flex: 1; padding: 0 16px 80px; }

  /* CARDS */
  .card { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 16px; margin-bottom: 12px; }
  .card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
  .card-title { font-family: 'Bebas Neue',sans-serif; font-size: 18px; letter-spacing: 0.05em; }
  .card-badge { background: var(--surface3); border-radius: 6px; padding: 4px 10px; font-size: 11px; font-weight: 600; color: var(--muted); letter-spacing: 0.05em; }
  .card-badge.crossfit { background: #ff6b3520; color: var(--accent2); }
  .card-badge.strength { background: #e8ff4720; color: var(--accent); }

  /* BUTTONS */
  .btn { border: none; border-radius: 8px; cursor: pointer; font-family: 'DM Sans',sans-serif; font-weight: 600; transition: all .15s; }
  .btn-primary { background: var(--accent); color: #000; padding: 12px 20px; font-size: 14px; width: 100%; }
  .btn-primary:hover { background: #d4eb30; }
  .btn-secondary { background: var(--surface2); color: var(--text); padding: 10px 16px; font-size: 13px; border: 1px solid var(--border); }
  .btn-secondary:hover { border-color: var(--accent); color: var(--accent); }
  .btn-danger { background: #ff444420; color: var(--danger); padding: 8px 14px; font-size: 13px; border: 1px solid #ff444430; }
  .btn-sm { padding: 6px 12px; font-size: 12px; background: var(--surface3); color: var(--text); border: 1px solid var(--border); border-radius: 6px; cursor: pointer; font-family: 'DM Sans',sans-serif; font-weight: 600; transition: all .15s; }
  .btn-sm:hover { border-color: var(--accent); color: var(--accent); }
  .btn-icon { background: var(--surface3); border: 1px solid var(--border); color: var(--text); border-radius: 8px; width: 36px; height: 36px; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all .15s; }
  .btn-icon:hover { border-color: var(--accent); color: var(--accent); }
  .fab { position: fixed; bottom: 80px; right: 16px; width: 56px; height: 56px; border-radius: 28px; background: var(--accent); border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 20px #e8ff4740; transition: transform .15s; z-index: 50; }
  .fab:hover { transform: scale(1.08); }

  /* INPUTS */
  .input { background: var(--surface2); border: 1px solid var(--border); border-radius: 8px; color: var(--text); font-family: 'DM Sans',sans-serif; font-size: 14px; padding: 10px 14px; width: 100%; outline: none; transition: border-color .15s; }
  .input:focus { border-color: var(--accent); }
  .input::placeholder { color: var(--muted); }
  .select { appearance: none; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' fill='%23888' viewBox='0 0 16 16'%3E%3Cpath d='M7.247 11.14L2.451 5.658C1.885 5.013 2.345 4 3.204 4h9.592a1 1 0 0 1 .753 1.659l-4.796 5.48a1 1 0 0 1-1.506 0z'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 12px center; }
  .label { font-size: 12px; font-weight: 600; color: var(--muted); letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 6px; display: block; }
  .field { margin-bottom: 14px; }
  .row { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .row3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 8px; }

  /* MODAL */
  .modal-overlay { position: fixed; inset: 0; background: #000a; z-index: 200; display: flex; align-items: flex-end; }
  .modal { background: var(--surface); border-top: 2px solid var(--accent); border-radius: 20px 20px 0 0; width: 100%; max-width: 480px; margin: 0 auto; padding: 24px 16px; max-height: 90vh; overflow-y: auto; }
  .modal-title { font-family: 'Bebas Neue',sans-serif; font-size: 28px; margin-bottom: 20px; }
  .modal-close { float: right; background: var(--surface3); border: none; color: var(--muted); width: 32px; height: 32px; border-radius: 50%; cursor: pointer; font-size: 18px; display: flex; align-items: center; justify-content: center; }

  /* SETS TABLE */
  .sets-header { display: grid; grid-template-columns: 40px 1fr 1fr 40px; gap: 8px; font-size: 11px; font-weight: 600; color: var(--muted); text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 8px; }
  .set-row { display: grid; grid-template-columns: 40px 1fr 1fr 40px; gap: 8px; align-items: center; margin-bottom: 6px; }
  .set-num { width: 36px; height: 36px; border-radius: 8px; background: var(--surface3); display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700; color: var(--muted); }
  .set-num.done { background: #44ff8820; color: var(--success); }

  /* STATS */
  .stat-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 16px; }
  .stat-card { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 16px; }
  .stat-value { font-family: 'Bebas Neue',sans-serif; font-size: 36px; color: var(--accent); line-height: 1; }
  .stat-label { font-size: 11px; color: var(--muted); font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; margin-top: 4px; }

  /* CHART */
  .chart-container { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 16px; margin-bottom: 12px; }
  .chart-title { font-family: 'Bebas Neue',sans-serif; font-size: 18px; margin-bottom: 16px; }
  .bar-chart { display: flex; align-items: flex-end; gap: 6px; height: 100px; }
  .bar-wrap { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 4px; }
  .bar { width: 100%; border-radius: 4px 4px 0 0; transition: height .3s; min-height: 2px; }
  .bar.strength { background: var(--accent); }
  .bar.crossfit { background: var(--accent2); }
  .bar-label { font-size: 10px; color: var(--muted); }

  /* CALENDAR */
  .calendar { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 16px; margin-bottom: 12px; }
  .cal-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
  .cal-month { font-family: 'Bebas Neue',sans-serif; font-size: 24px; }
  .cal-nav { display: flex; gap: 8px; }
  .cal-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px; }
  .cal-day-name { text-align: center; font-size: 11px; font-weight: 600; color: var(--muted); padding: 4px 0; letter-spacing: 0.05em; }
  .cal-day { aspect-ratio: 1; border-radius: 8px; display: flex; flex-direction: column; align-items: center; justify-content: center; font-size: 12px; font-weight: 500; cursor: pointer; position: relative; transition: all .15s; border: 1px solid transparent; }
  .cal-day:hover { border-color: var(--border); }
  .cal-day.today { border-color: var(--accent); color: var(--accent); }
  .cal-day.selected { background: var(--accent); color: #000; font-weight: 700; }
  .cal-day.other-month { color: var(--surface3); }
  .cal-dot { width: 5px; height: 5px; border-radius: 50%; position: absolute; bottom: 3px; }
  .cal-dot.strength { background: var(--accent); }
  .cal-dot.crossfit { background: var(--accent2); }
  .cal-dot.both { background: linear-gradient(90deg, var(--accent) 50%, var(--accent2) 50%); }

  /* WORKOUT LIST */
  .workout-item { border-left: 3px solid var(--border); padding: 12px 14px; margin-bottom: 8px; background: var(--surface2); border-radius: 0 8px 8px 0; cursor: pointer; transition: all .15s; }
  .workout-item:hover { border-left-color: var(--accent); }
  .workout-item.crossfit { border-left-color: var(--accent2); }
  .workout-item.strength { border-left-color: var(--accent); }
  .workout-meta { display: flex; gap: 8px; margin-top: 6px; flex-wrap: wrap; }
  .workout-tag { font-size: 11px; color: var(--muted); background: var(--surface3); padding: 2px 8px; border-radius: 4px; }

  /* EXERCISE LIST */
  .exercise-item { display: flex; justify-content: space-between; align-items: center; padding: 10px 0; border-bottom: 1px solid var(--border); }
  .exercise-item:last-child { border-bottom: none; }
  .exercise-name { font-weight: 500; font-size: 14px; }
  .exercise-detail { font-size: 12px; color: var(--muted); margin-top: 2px; }

  /* CHIPS */
  .chip-group { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 14px; }
  .chip { padding: 6px 14px; border-radius: 20px; font-size: 12px; font-weight: 600; cursor: pointer; border: 1px solid var(--border); background: var(--surface2); color: var(--muted); transition: all .15s; }
  .chip.active { background: var(--accent); color: #000; border-color: var(--accent); }
  .chip.cf { }
  .chip.cf.active { background: var(--accent2); border-color: var(--accent2); color: #fff; }

  /* EMPTY */
  .empty { text-align: center; padding: 48px 16px; color: var(--muted); }
  .empty-icon { font-size: 48px; margin-bottom: 12px; }
  .empty h3 { font-family: 'Bebas Neue',sans-serif; font-size: 22px; color: var(--text); margin-bottom: 8px; }

  /* DIVIDER */
  .divider { height: 1px; background: var(--border); margin: 16px 0; }

  /* TICKER */
  .ticker { display: flex; gap: 24px; overflow-x: auto; padding: 0 0 8px; scrollbar-width: none; }
  .ticker::-webkit-scrollbar { display: none; }
  .ticker-item { flex-shrink: 0; }

  /* TOAST */
  .toast { position: fixed; top: 16px; left: 50%; transform: translateX(-50%); background: var(--accent); color: #000; font-weight: 700; font-size: 13px; padding: 10px 20px; border-radius: 8px; z-index: 999; animation: fadeInOut 2.5s forwards; }
  @keyframes fadeInOut { 0%{opacity:0;top:24px} 15%{opacity:1;top:16px} 80%{opacity:1} 100%{opacity:0} }
`;

// ─── ICONS ────────────────────────────────────────────────────────────────────
const Icon = ({ name, size = 20 }) => {
  const icons = {
    dumbbell: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 4v16M18 4v16M3 8h3M18 8h3M3 16h3M18 16h3M6 8h12M6 16h12"/></svg>,
    fire: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 2C6 8 4 12 8 15a5 5 0 0 0 8 0c4-3 2-7-4-13z"/><path d="M12 2c0 5-3 7-3 10a3 3 0 0 0 6 0c0-3-3-5-3-10z"/></svg>,
    chart: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="4" y="14" width="4" height="6"/><rect x="10" y="9" width="4" height="11"/><rect x="16" y="4" width="4" height="16"/></svg>,
    calendar: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>,
    plus: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M12 5v14M5 12h14"/></svg>,
    trash: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/></svg>,
    chevLeft: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M15 18l-6-6 6-6"/></svg>,
    chevRight: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M9 18l6-6-6-6"/></svg>,
    check: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M5 13l4 4L19 7"/></svg>,
    x: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>,
    home: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M3 12L12 3l9 9M5 10v9h5v-5h4v5h5v-9"/></svg>,
  };
  return <span style={{ width: size, height: size, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>{icons[name]}</span>;
};

// ─── STORAGE ──────────────────────────────────────────────────────────────────
const useStorage = (key, initial) => {
  const [state, setState] = useState(() => {
    try {
      const v = localStorage.getItem(key);
      return v ? JSON.parse(v) : initial;
    } catch { return initial; }
  });
  const set = useCallback(val => {
    setState(prev => {
      const next = typeof val === "function" ? val(prev) : val;
      try { localStorage.setItem(key, JSON.stringify(next)); } catch {}
      return next;
    });
  }, [key]);
  return [state, set];
};

// ─── APP ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [tab, setTab] = useState("home");
  const [workouts, setWorkouts] = useStorage("workouts_v1", []);
  const [modal, setModal] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = msg => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  const addWorkout = (workout) => {
    const w = { ...workout, id: Date.now(), createdAt: new Date().toISOString() };
    setWorkouts(prev => [w, ...prev]);
    setModal(null);
    showToast("Träning sparad! 💪");
  };

  const deleteWorkout = (id) => {
    setWorkouts(prev => prev.filter(w => w.id !== id));
    showToast("Borttagen");
  };

  return (
    <>
      <style>{FONTS}{STYLES}</style>
      <div className="app">
        <nav className="nav">
          {[
            { id: "home", icon: "home", label: "Hem" },
            { id: "log", icon: "dumbbell", label: "Logga" },
            { id: "stats", icon: "chart", label: "Statistik" },
            { id: "calendar", icon: "calendar", label: "Kalender" },
          ].map(t => (
            <button key={t.id} className={`nav-btn ${tab === t.id ? "active" : ""}`} onClick={() => setTab(t.id)}>
              <Icon name={t.icon} size={20} />
              {t.label}
              <div className="nav-indicator" />
            </button>
          ))}
        </nav>

        {tab === "home" && <HomeTab workouts={workouts} onOpen={() => setModal("new")} />}
        {tab === "log" && <LogTab workouts={workouts} onNew={() => setModal("new")} onDelete={deleteWorkout} />}
        {tab === "stats" && <StatsTab workouts={workouts} />}
        {tab === "calendar" && <CalendarTab workouts={workouts} onNew={() => setModal("new")} />}

        <button className="fab" onClick={() => setModal("new")}>
          <Icon name="plus" size={28} />
        </button>

        {modal === "new" && <NewWorkoutModal onSave={addWorkout} onClose={() => setModal(null)} />}
        {toast && <div className="toast">{toast}</div>}
      </div>
    </>
  );
}

// ─── HOME TAB ────────────────────────────────────────────────────────────────
function HomeTab({ workouts, onOpen }) {
  const today = new Date();
  const todayStr = today.toDateString();
  const thisWeek = workouts.filter(w => {
    const d = new Date(w.createdAt);
    const diff = (today - d) / 86400000;
    return diff < 7;
  });
  const strengthThisWeek = thisWeek.filter(w => w.type === "strength").length;
  const cfThisWeek = thisWeek.filter(w => w.type === "crossfit").length;
  const todayWorkouts = workouts.filter(w => new Date(w.createdAt).toDateString() === todayStr);
  const streak = calcStreak(workouts);

  const greet = () => {
    const h = today.getHours();
    if (h < 10) return "God morgon";
    if (h < 17) return "Hej";
    return "God kväll";
  };

  return (
    <>
      <div className="page-header">
        <div style={{ color: "var(--muted)", fontSize: 13, marginBottom: 4 }}>{greet()} 👋</div>
        <h1>DASHBOARD</h1>
        <div className="sub">{today.toLocaleDateString("sv-SE", { weekday: "long", day: "numeric", month: "long" })}</div>
      </div>
      <div className="content">
        <div className="stat-grid">
          <div className="stat-card">
            <div className="stat-value">{streak}</div>
            <div className="stat-label">Dagars streak</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{thisWeek.length}</div>
            <div className="stat-label">Pass denna vecka</div>
          </div>
          <div className="stat-card">
            <div className="stat-value" style={{ color: "var(--accent)" }}>{strengthThisWeek}</div>
            <div className="stat-label">Styrka v.</div>
          </div>
          <div className="stat-card">
            <div className="stat-value" style={{ color: "var(--accent2)" }}>{cfThisWeek}</div>
            <div className="stat-label">CrossFit v.</div>
          </div>
        </div>

        <div className="card" style={{ borderLeft: "3px solid var(--accent)" }}>
          <div className="card-header">
            <span className="card-title">IDAG</span>
            <span style={{ fontSize: 12, color: "var(--muted)" }}>{todayWorkouts.length} pass</span>
          </div>
          {todayWorkouts.length === 0 ? (
            <div style={{ color: "var(--muted)", fontSize: 13 }}>Inget loggat ännu idag. Dags att träna? 🔥</div>
          ) : (
            todayWorkouts.map(w => <MiniWorkoutCard key={w.id} workout={w} />)
          )}
        </div>

        {workouts.length === 0 && (
          <div className="empty">
            <div className="empty-icon">🏋️</div>
            <h3>Välkommen!</h3>
            <p style={{ fontSize: 13 }}>Logga ditt första träningspass för att komma igång.</p>
            <div style={{ height: 16 }} />
            <button className="btn btn-primary" onClick={onOpen}>Logga första passet</button>
          </div>
        )}

        {workouts.length > 0 && (
          <div className="card">
            <div className="card-header"><span className="card-title">SENASTE PASSEN</span></div>
            {workouts.slice(0, 3).map(w => <MiniWorkoutCard key={w.id} workout={w} />)}
          </div>
        )}
      </div>
    </>
  );
}

function MiniWorkoutCard({ workout: w }) {
  return (
    <div style={{ borderLeft: `3px solid ${w.type === "crossfit" ? "var(--accent2)" : "var(--accent)"}`, paddingLeft: 12, marginBottom: 10 }}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <span style={{ fontWeight: 600, fontSize: 14 }}>{w.name}</span>
        <span style={{ fontSize: 11, color: "var(--muted)" }}>{new Date(w.createdAt).toLocaleDateString("sv-SE")}</span>
      </div>
      <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>
        {w.type === "crossfit" ? `${w.wodType || "WOD"} · ${w.result || "–"}` : `${(w.exercises || []).length} övningar`}
      </div>
    </div>
  );
}

// ─── LOG TAB ─────────────────────────────────────────────────────────────────
function LogTab({ workouts, onNew, onDelete }) {
  const [filter, setFilter] = useState("all");
  const filtered = workouts.filter(w => filter === "all" || w.type === filter);

  return (
    <>
      <div className="page-header">
        <h1>TRÄNINGSLOGG</h1>
        <div className="sub">{workouts.length} pass totalt</div>
      </div>
      <div className="content">
        <div className="chip-group">
          <button className={`chip ${filter === "all" ? "active" : ""}`} onClick={() => setFilter("all")}>Alla</button>
          <button className={`chip ${filter === "strength" ? "active" : ""}`} onClick={() => setFilter("strength")}>Styrka</button>
          <button className={`chip cf ${filter === "crossfit" ? "active cf" : ""}`} onClick={() => setFilter("crossfit")}>CrossFit</button>
        </div>
        {filtered.length === 0 && (
          <div className="empty">
            <div className="empty-icon">{filter === "crossfit" ? "🔥" : "💪"}</div>
            <h3>Inga pass här</h3>
            <p style={{ fontSize: 13 }}>Logga ett nytt pass med knappen nedan.</p>
          </div>
        )}
        {filtered.map(w => <WorkoutCard key={w.id} workout={w} onDelete={onDelete} />)}
      </div>
    </>
  );
}

function WorkoutCard({ workout: w, onDelete }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="card" style={{ borderLeft: `3px solid ${w.type === "crossfit" ? "var(--accent2)" : "var(--accent)"}` }}>
      <div className="card-header" onClick={() => setOpen(o => !o)} style={{ cursor: "pointer" }}>
        <div>
          <div className="card-title">{w.name}</div>
          <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>
            {new Date(w.createdAt).toLocaleDateString("sv-SE", { weekday: "short", day: "numeric", month: "short" })}
          </div>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <span className={`card-badge ${w.type}`}>{w.type === "crossfit" ? "CrossFit" : "Styrka"}</span>
          <button className="btn-icon" onClick={e => { e.stopPropagation(); onDelete(w.id); }}>
            <Icon name="trash" size={16} />
          </button>
        </div>
      </div>
      {open && (
        <>
          <div className="divider" />
          {w.type === "crossfit" ? (
            <div>
              <div className="field">
                <span className="label">Typ</span>
                <div style={{ fontWeight: 600 }}>{w.wodType || "–"}</div>
              </div>
              {w.result && <div className="field"><span className="label">Resultat</span><div style={{ fontWeight: 600, color: "var(--accent)" }}>{w.result}</div></div>}
              {w.rxScaled && <div className="field"><span className="label">Nivå</span><div style={{ fontWeight: 600 }}>{w.rxScaled}</div></div>}
              {w.notes && <div className="field"><span className="label">Anteckningar</span><div style={{ fontSize: 13, color: "var(--muted)" }}>{w.notes}</div></div>}
            </div>
          ) : (
            <div>
              {(w.exercises || []).map((ex, i) => (
                <div key={i} style={{ marginBottom: 12 }}>
                  <div style={{ fontWeight: 600, marginBottom: 6 }}>{ex.name}</div>
                  {(ex.sets || []).map((s, j) => (
                    <div key={j} style={{ display: "flex", gap: 12, fontSize: 13, color: "var(--muted)", marginBottom: 2 }}>
                      <span>Set {j + 1}</span>
                      <span>{s.reps} reps</span>
                      {s.weight && <span>{s.weight} kg</span>}
                    </div>
                  ))}
                </div>
              ))}
              {w.notes && <div style={{ fontSize: 13, color: "var(--muted)", marginTop: 8 }}>{w.notes}</div>}
            </div>
          )}
        </>
      )}
    </div>
  );
}

// ─── STATS TAB ───────────────────────────────────────────────────────────────
function StatsTab({ workouts }) {
  const [period, setPeriod] = useState("month");
  const now = new Date();

  const filtered = workouts.filter(w => {
    const d = new Date(w.createdAt);
    if (period === "week") return (now - d) / 86400000 < 7;
    if (period === "month") return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    return d.getFullYear() === now.getFullYear();
  });

  const strength = filtered.filter(w => w.type === "strength");
  const cf = filtered.filter(w => w.type === "crossfit");

  // Volym per dag (senaste 7 dagar)
  const barData = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(now);
    d.setDate(d.getDate() - (6 - i));
    const ds = d.toDateString();
    const sw = workouts.filter(w => new Date(w.createdAt).toDateString() === ds && w.type === "strength").length;
    const cw = workouts.filter(w => new Date(w.createdAt).toDateString() === ds && w.type === "crossfit").length;
    return { label: d.toLocaleDateString("sv-SE", { weekday: "short" }).slice(0, 2), s: sw, c: cw };
  });
  const maxBar = Math.max(1, ...barData.map(b => b.s + b.c));

  // Topp övningar
  const exMap = {};
  strength.forEach(w => (w.exercises || []).forEach(ex => { exMap[ex.name] = (exMap[ex.name] || 0) + 1; }));
  const topEx = Object.entries(exMap).sort((a, b) => b[1] - a[1]).slice(0, 5);

  const totalSets = strength.reduce((a, w) => a + (w.exercises || []).reduce((b, ex) => b + (ex.sets || []).length, 0), 0);
  const totalVol = strength.reduce((a, w) => a + (w.exercises || []).reduce((b, ex) => b + (ex.sets || []).reduce((c, s) => c + (parseFloat(s.weight) || 0) * (parseInt(s.reps) || 0), 0), 0), 0);

  return (
    <>
      <div className="page-header">
        <h1>STATISTIK</h1>
        <div className="sub">Din träningsöversikt</div>
      </div>
      <div className="content">
        <div className="chip-group">
          {["week", "month", "year"].map(p => (
            <button key={p} className={`chip ${period === p ? "active" : ""}`} onClick={() => setPeriod(p)}>
              {{ week: "Vecka", month: "Månad", year: "År" }[p]}
            </button>
          ))}
        </div>

        <div className="stat-grid">
          <div className="stat-card"><div className="stat-value">{filtered.length}</div><div className="stat-label">Pass totalt</div></div>
          <div className="stat-card"><div className="stat-value">{totalSets}</div><div className="stat-label">Totalt sets</div></div>
          <div className="stat-card"><div className="stat-value" style={{ color: "var(--accent)" }}>{strength.length}</div><div className="stat-label">Styrkepass</div></div>
          <div className="stat-card"><div className="stat-value" style={{ color: "var(--accent2)" }}>{cf.length}</div><div className="stat-label">CF-pass</div></div>
        </div>

        {totalVol > 0 && (
          <div className="stat-card" style={{ marginBottom: 12, borderRadius: 12, background: "var(--surface)", border: "1px solid var(--border)", padding: 16 }}>
            <div className="stat-value" style={{ fontSize: 28 }}>{Math.round(totalVol).toLocaleString("sv-SE")} <span style={{ fontSize: 16 }}>kg</span></div>
            <div className="stat-label">Total volym (vikt × reps)</div>
          </div>
        )}

        <div className="chart-container">
          <div className="chart-title">PASS SENASTE 7 DAGARNA</div>
          <div className="bar-chart">
            {barData.map((b, i) => (
              <div key={i} className="bar-wrap">
                <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "flex-end", width: "100%", gap: 2 }}>
                  {b.c > 0 && <div className="bar crossfit" style={{ height: `${(b.c / maxBar) * 80}px` }} />}
                  {b.s > 0 && <div className="bar strength" style={{ height: `${(b.s / maxBar) * 80}px` }} />}
                  {b.s + b.c === 0 && <div style={{ height: 2, background: "var(--surface3)", borderRadius: 2 }} />}
                </div>
                <div className="bar-label">{b.label}</div>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 16, marginTop: 12 }}>
            <div style={{ display: "flex", gap: 6, alignItems: "center", fontSize: 11, color: "var(--muted)" }}>
              <div style={{ width: 12, height: 12, borderRadius: 3, background: "var(--accent)" }} />Styrka
            </div>
            <div style={{ display: "flex", gap: 6, alignItems: "center", fontSize: 11, color: "var(--muted)" }}>
              <div style={{ width: 12, height: 12, borderRadius: 3, background: "var(--accent2)" }} />CrossFit
            </div>
          </div>
        </div>

        {topEx.length > 0 && (
          <div className="chart-container">
            <div className="chart-title">TOPP ÖVNINGAR</div>
            {topEx.map(([name, count]) => (
              <div key={name} style={{ marginBottom: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 4 }}>
                  <span>{name}</span><span style={{ color: "var(--muted)" }}>{count} pass</span>
                </div>
                <div style={{ height: 6, background: "var(--surface3)", borderRadius: 3, overflow: "hidden" }}>
                  <div style={{ height: "100%", background: "var(--accent)", borderRadius: 3, width: `${(count / (topEx[0][1] || 1)) * 100}%`, transition: "width .4s" }} />
                </div>
              </div>
            ))}
          </div>
        )}

        {workouts.length === 0 && (
          <div className="empty">
            <div className="empty-icon">📊</div>
            <h3>Ingen data ännu</h3>
            <p style={{ fontSize: 13 }}>Logga träningspass för att se statistik.</p>
          </div>
        )}
      </div>
    </>
  );
}

// ─── CALENDAR TAB ────────────────────────────────────────────────────────────
function CalendarTab({ workouts, onNew }) {
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());
  const [selected, setSelected] = useState(null);

  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const startDow = (firstDay.getDay() + 6) % 7; // Mon start
  const daysInMonth = lastDay.getDate();

  const workoutMap = {};
  workouts.forEach(w => {
    const d = new Date(w.createdAt);
    if (d.getFullYear() === year && d.getMonth() === month) {
      const k = d.getDate();
      if (!workoutMap[k]) workoutMap[k] = [];
      workoutMap[k].push(w);
    }
  });

  const cells = [];
  for (let i = 0; i < startDow; i++) cells.push({ day: null });
  for (let d = 1; d <= daysInMonth; d++) cells.push({ day: d, ws: workoutMap[d] || [] });
  while (cells.length % 7 !== 0) cells.push({ day: null });

  const prevMonth = () => { if (month === 0) { setMonth(11); setYear(y => y - 1); } else setMonth(m => m - 1); setSelected(null); };
  const nextMonth = () => { if (month === 11) { setMonth(0); setYear(y => y + 1); } else setMonth(m => m + 1); setSelected(null); };

  const monthNames = ["Januari", "Februari", "Mars", "April", "Maj", "Juni", "Juli", "Augusti", "September", "Oktober", "November", "December"];

  const selectedWorkouts = selected ? (workoutMap[selected] || []) : [];

  return (
    <>
      <div className="page-header">
        <h1>KALENDER</h1>
        <div className="sub">Din träningshistorik</div>
      </div>
      <div className="content">
        <div className="calendar">
          <div className="cal-header">
            <div className="cal-month">{monthNames[month]} {year}</div>
            <div className="cal-nav">
              <button className="btn-icon" onClick={prevMonth}><Icon name="chevLeft" size={16} /></button>
              <button className="btn-icon" onClick={nextMonth}><Icon name="chevRight" size={16} /></button>
            </div>
          </div>
          <div className="cal-grid">
            {["M", "T", "O", "T", "F", "L", "S"].map((d, i) => (
              <div key={i} className="cal-day-name">{d}</div>
            ))}
            {cells.map((c, i) => {
              if (!c.day) return <div key={i} />;
              const isToday = c.day === today.getDate() && month === today.getMonth() && year === today.getFullYear();
              const hasSt = c.ws.some(w => w.type === "strength");
              const hasCf = c.ws.some(w => w.type === "crossfit");
              const dotClass = hasSt && hasCf ? "both" : hasSt ? "strength" : hasCf ? "crossfit" : "";
              return (
                <div key={i} className={`cal-day ${isToday ? "today" : ""} ${selected === c.day ? "selected" : ""}`} onClick={() => setSelected(s => s === c.day ? null : c.day)}>
                  {c.day}
                  {dotClass && <div className={`cal-dot ${dotClass}`} />}
                </div>
              );
            })}
          </div>
        </div>

        {selected && (
          <div className="card">
            <div className="card-header">
              <span className="card-title">{selected} {monthNames[month]}</span>
              <span style={{ fontSize: 12, color: "var(--muted)" }}>{selectedWorkouts.length} pass</span>
            </div>
            {selectedWorkouts.length === 0 ? (
              <div style={{ color: "var(--muted)", fontSize: 13 }}>Ingen träning denna dag.</div>
            ) : (
              selectedWorkouts.map(w => (
                <div key={w.id} className={`workout-item ${w.type}`}>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{w.name}</div>
                  <div className="workout-meta">
                    <span className="workout-tag">{w.type === "crossfit" ? "CrossFit" : "Styrka"}</span>
                    {w.type === "crossfit" && w.result && <span className="workout-tag">{w.result}</span>}
                    {w.type === "strength" && <span className="workout-tag">{(w.exercises || []).length} övningar</span>}
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </>
  );
}

// ─── NEW WORKOUT MODAL ───────────────────────────────────────────────────────
function NewWorkoutModal({ onSave, onClose }) {
  const [type, setType] = useState("strength");
  const [name, setName] = useState("");
  const [exercises, setExercises] = useState([{ name: "", sets: [{ reps: "", weight: "" }] }]);
  const [wodType, setWodType] = useState("AMRAP");
  const [result, setResult] = useState("");
  const [rxScaled, setRxScaled] = useState("RX");
  const [notes, setNotes] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));

  const addExercise = () => setExercises(ex => [...ex, { name: "", sets: [{ reps: "", weight: "" }] }]);
  const removeExercise = (i) => setExercises(ex => ex.filter((_, idx) => idx !== i));
  const updateExerciseName = (i, val) => setExercises(ex => ex.map((e, idx) => idx === i ? { ...e, name: val } : e));
  const addSet = (ei) => setExercises(ex => ex.map((e, idx) => idx === ei ? { ...e, sets: [...e.sets, { reps: "", weight: e.sets[e.sets.length - 1]?.weight || "" }] } : e));
  const removeSet = (ei, si) => setExercises(ex => ex.map((e, idx) => idx === ei ? { ...e, sets: e.sets.filter((_, sidx) => sidx !== si) } : e));
  const updateSet = (ei, si, field, val) => setExercises(ex => ex.map((e, idx) => idx === ei ? { ...e, sets: e.sets.map((s, sidx) => sidx === si ? { ...s, [field]: val } : s) } : e));

  const save = () => {
    if (!name.trim()) return alert("Ange namn på passet");
    const base = { name: name.trim(), notes, createdAt: new Date(date).toISOString() };
    if (type === "crossfit") {
      onSave({ ...base, type: "crossfit", wodType, result, rxScaled });
    } else {
      const cleanEx = exercises.filter(e => e.name.trim()).map(e => ({
        name: e.name,
        sets: e.sets.filter(s => s.reps)
      }));
      onSave({ ...base, type: "strength", exercises: cleanEx });
    }
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <div className="modal-title">NYTT PASS</div>
          <button className="modal-close" onClick={onClose}><Icon name="x" size={16} /></button>
        </div>

        <div className="field">
          <label className="label">Typ av pass</label>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            <button className={`btn btn-secondary ${type === "strength" ? "active" : ""}`} style={type === "strength" ? { borderColor: "var(--accent)", color: "var(--accent)" } : {}} onClick={() => setType("strength")}>
              💪 Styrka
            </button>
            <button className={`btn btn-secondary ${type === "crossfit" ? "active" : ""}`} style={type === "crossfit" ? { borderColor: "var(--accent2)", color: "var(--accent2)" } : {}} onClick={() => setType("crossfit")}>
              🔥 CrossFit
            </button>
          </div>
        </div>

        <div className="row">
          <div className="field">
            <label className="label">Datum</label>
            <input type="date" className="input" value={date} onChange={e => setDate(e.target.value)} />
          </div>
          <div className="field">
            <label className="label">Namn på passet</label>
            <input className="input" placeholder={type === "crossfit" ? "t.ex. Murph" : "t.ex. Bröst & Rygg"} value={name} onChange={e => setName(e.target.value)} />
          </div>
        </div>

        {type === "crossfit" ? (
          <>
            <div className="field">
              <label className="label">WOD-typ</label>
              <select className="input select" value={wodType} onChange={e => setWodType(e.target.value)}>
                {["AMRAP", "For Time", "EMOM", "Chipper", "Ladder", "Max Effort", "Hero WOD", "Benchmark", "Annan"].map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div className="row">
              <div className="field">
                <label className="label">Resultat</label>
                <input className="input" placeholder="t.ex. 12:45 / 8 ronder" value={result} onChange={e => setResult(e.target.value)} />
              </div>
              <div className="field">
                <label className="label">Nivå</label>
                <select className="input select" value={rxScaled} onChange={e => setRxScaled(e.target.value)}>
                  <option>RX</option><option>Scaled</option><option>RX+</option>
                </select>
              </div>
            </div>
          </>
        ) : (
          <>
            {exercises.map((ex, ei) => (
              <div key={ei} className="card" style={{ background: "var(--surface2)", marginBottom: 10 }}>
                <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
                  <input className="input" placeholder="Övningsnamn, t.ex. Bänkpress" value={ex.name} onChange={e => updateExerciseName(ei, e.target.value)} style={{ flex: 1 }} />
                  {exercises.length > 1 && (
                    <button className="btn-icon" onClick={() => removeExercise(ei)}><Icon name="x" size={14} /></button>
                  )}
                </div>
                <div className="sets-header">
                  <div>Set</div><div>Reps</div><div>Kg</div><div />
                </div>
                {ex.sets.map((s, si) => (
                  <div key={si} className="set-row">
                    <div className={`set-num ${s.reps && s.weight ? "done" : ""}`}>{si + 1}</div>
                    <input className="input" type="number" placeholder="Reps" value={s.reps} onChange={e => updateSet(ei, si, "reps", e.target.value)} min="0" />
                    <input className="input" type="number" placeholder="Kg" value={s.weight} onChange={e => updateSet(ei, si, "weight", e.target.value)} min="0" step="0.5" />
                    {ex.sets.length > 1 && <button className="btn-icon" style={{ width: 32, height: 32 }} onClick={() => removeSet(ei, si)}><Icon name="x" size={12} /></button>}
                  </div>
                ))}
                <button className="btn-sm" style={{ marginTop: 8 }} onClick={() => addSet(ei)}>+ Set</button>
              </div>
            ))}
            <button className="btn btn-secondary" style={{ width: "100%", marginBottom: 14 }} onClick={addExercise}>+ Lägg till övning</button>
          </>
        )}

        <div className="field">
          <label className="label">Anteckningar</label>
          <textarea className="input" rows={3} placeholder="Hur gick det? Hur kände du dig?" value={notes} onChange={e => setNotes(e.target.value)} style={{ resize: "none" }} />
        </div>

        <button className="btn btn-primary" onClick={save}>
          Spara pass
        </button>
        <div style={{ height: 8 }} />
      </div>
    </div>
  );
}

// ─── HELPERS ─────────────────────────────────────────────────────────────────
function calcStreak(workouts) {
  if (!workouts.length) return 0;
  const days = new Set(workouts.map(w => new Date(w.createdAt).toDateString()));
  let streak = 0;
  const d = new Date();
  while (days.has(d.toDateString())) {
    streak++;
    d.setDate(d.getDate() - 1);
  }
  return streak;
}
