/* ============================================================
 * DSA Visual Learning Hub — Global Styles
 * Glassmorphism · Gradients · Dark/Light · Responsive
 * ============================================================ */

:root {
  --c-primary-50: #eef4ff; --c-primary-100: #d9e6ff; --c-primary-300: #7fa8ff;
  --c-primary-500: #3b82f6; --c-primary-600: #2563eb; --c-primary-700: #1d4ed8;
  --c-accent-300: #5eead4; --c-accent-500: #14b8a6; --c-accent-600: #0d9488;
  --c-success-500: #22c55e; --c-warning-500: #f59e0b; --c-error-500: #ef4444;
  --c-secondary-500: #8b5cf6;

  --bg-grad-1: #f0f6ff; --bg-grad-2: #e7e0ff; --bg-grad-3: #d6f5ef; --bg-solid: #f5f7fb;
  --text-primary: #0f172a; --text-secondary: #475569; --text-muted: #64748b;
  --glass-bg: rgba(255,255,255,0.55); --glass-bg-strong: rgba(255,255,255,0.75);
  --glass-border: rgba(255,255,255,0.6); --glass-shadow: 0 8px 32px rgba(31,38,135,0.12);
  --glass-shadow-hover: 0 12px 40px rgba(31,38,135,0.18);
  --card-bg: rgba(255,255,255,0.7); --card-border: rgba(255,255,255,0.7);
  --input-bg: rgba(255,255,255,0.7); --input-border: rgba(148,163,184,0.4);
  --code-bg: rgba(15,23,42,0.04); --code-text: #0f172a;
  --chip-bg: rgba(59,130,246,0.1); --chip-text: #1d4ed8;
  --table-stripe: rgba(59,130,246,0.04); --table-border: rgba(148,163,184,0.25);
  --shadow-sm: 0 2px 8px rgba(15,23,42,0.06); --shadow-md: 0 6px 24px rgba(15,23,42,0.1);
  --shadow-lg: 0 16px 48px rgba(15,23,42,0.14);
  --radius-sm: 8px; --radius-md: 14px; --radius-lg: 20px; --radius-xl: 28px;
  --grad-primary: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
  --grad-accent: linear-gradient(135deg, #14b8a6 0%, #3b82f6 100%);
  --grad-warm: linear-gradient(135deg, #f59e0b 0%, #ef4444 100%);
  --grad-hero: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #14b8a6 100%);
  --font-sans: 'Inter', system-ui, -apple-system, sans-serif;
  --font-mono: 'JetBrains Mono', 'SF Mono', Consolas, monospace;
  --transition: 0.25s cubic-bezier(0.4,0,0.2,1);
}

[data-theme='dark'] {
  --bg-grad-1: #0a0f1e; --bg-grad-2: #0d1424; --bg-grad-3: #0a1a1a; --bg-solid: #0a0f1e;
  --text-primary: #f1f5f9; --text-secondary: #cbd5e1; --text-muted: #94a3b8;
  --glass-bg: rgba(15,23,42,0.55); --glass-bg-strong: rgba(15,23,42,0.8);
  --glass-border: rgba(148,163,184,0.18); --glass-shadow: 0 8px 32px rgba(0,0,0,0.4);
  --glass-shadow-hover: 0 12px 40px rgba(0,0,0,0.5);
  --card-bg: rgba(15,23,42,0.6); --card-border: rgba(148,163,184,0.2);
  --input-bg: rgba(15,23,42,0.6); --input-border: rgba(148,163,184,0.3);
  --code-bg: rgba(0,0,0,0.3); --code-text: #e2e8f0;
  --chip-bg: rgba(59,130,246,0.18); --chip-text: #93c5fd;
  --table-stripe: rgba(148,163,184,0.05); --table-border: rgba(148,163,184,0.2);
  --shadow-sm: 0 2px 8px rgba(0,0,0,0.3); --shadow-md: 0 6px 24px rgba(0,0,0,0.4);
  --shadow-lg: 0 16px 48px rgba(0,0,0,0.5);
}

* { margin: 0; padding: 0; box-sizing: border-box; }
html { scroll-behavior: smooth; scroll-padding-top: 80px; }
body { font-family: var(--font-sans); color: var(--text-primary); background: var(--bg-solid); line-height: 1.5; min-height: 100vh; overflow-x: hidden; transition: background var(--transition), color var(--transition); }

body::before {
  content: ''; position: fixed; inset: 0; z-index: -2;
  background: radial-gradient(circle at 15% 20%, var(--bg-grad-1) 0%, transparent 45%), radial-gradient(circle at 85% 30%, var(--bg-grad-2) 0%, transparent 45%), radial-gradient(circle at 50% 90%, var(--bg-grad-3) 0%, transparent 50%);
  background-size: 200% 200%; animation: bgShift 20s ease-in-out infinite;
}
@keyframes bgShift { 0%,100% { background-position: 0% 0%, 100% 0%, 50% 100%; } 50% { background-position: 30% 20%, 70% 30%, 60% 80%; } }

.orb { position: fixed; border-radius: 50%; filter: blur(80px); opacity: 0.4; z-index: -1; pointer-events: none; animation: float 18s ease-in-out infinite; }
.orb-1 { width: 400px; height: 400px; background: var(--c-primary-500); top: -100px; left: -100px; }
.orb-2 { width: 350px; height: 350px; background: var(--c-accent-500); bottom: -80px; right: -80px; animation-delay: -6s; }
.orb-3 { width: 300px; height: 300px; background: var(--c-secondary-500); top: 40%; right: 20%; animation-delay: -12s; opacity: 0.25; }
@keyframes float { 0%,100% { transform: translate(0,0) scale(1); } 33% { transform: translate(40px,-30px) scale(1.05); } 66% { transform: translate(-30px,40px) scale(0.95); } }

h1,h2,h3,h4 { line-height: 1.2; font-weight: 700; letter-spacing: -0.02em; }
h1 { font-size: clamp(2.2rem, 5vw, 3.8rem); } h2 { font-size: clamp(1.8rem, 3.5vw, 2.6rem); }
h3 { font-size: clamp(1.2rem, 2vw, 1.5rem); } h4 { font-size: 1.05rem; }
p { color: var(--text-secondary); } a { color: var(--c-primary-600); text-decoration: none; }
[data-theme='dark'] a { color: var(--c-primary-300); }
.gradient-text { background: var(--grad-hero); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }

.glass { background: var(--glass-bg); backdrop-filter: blur(16px) saturate(160%); -webkit-backdrop-filter: blur(16px) saturate(160%); border: 1px solid var(--glass-border); box-shadow: var(--glass-shadow); border-radius: var(--radius-lg); }
.glass-strong { background: var(--glass-bg-strong); backdrop-filter: blur(20px) saturate(180%); -webkit-backdrop-filter: blur(20px) saturate(180%); border: 1px solid var(--glass-border); box-shadow: var(--glass-shadow); border-radius: var(--radius-lg); }

/* Navbar */
.navbar { position: fixed; top: 0; left: 0; right: 0; z-index: 100; padding: 0.85rem 1.5rem; display: flex; align-items: center; justify-content: space-between; gap: 1rem; transition: all var(--transition); }
.navbar.scrolled { background: var(--glass-bg-strong); backdrop-filter: blur(20px) saturate(180%); -webkit-backdrop-filter: blur(20px) saturate(180%); border-bottom: 1px solid var(--glass-border); box-shadow: var(--shadow-sm); }
.nav-brand { display: flex; align-items: center; gap: 0.6rem; font-weight: 800; font-size: 1.15rem; cursor: pointer; }
.nav-brand-icon { width: 38px; height: 38px; display: grid; place-items: center; border-radius: 10px; background: var(--grad-primary); color: white; box-shadow: 0 4px 14px rgba(59,130,246,0.4); }
.nav-links { display: flex; align-items: center; gap: 0.3rem; list-style: none; }
.nav-links a { padding: 0.5rem 0.9rem; border-radius: 10px; color: var(--text-secondary); font-weight: 500; font-size: 0.92rem; transition: all var(--transition); cursor: pointer; }
.nav-links a:hover { color: var(--text-primary); background: var(--chip-bg); }
.nav-actions { display: flex; align-items: center; gap: 0.5rem; }
.theme-toggle, .nav-toggle { width: 42px; height: 42px; display: grid; place-items: center; border-radius: 12px; border: 1px solid var(--glass-border); background: var(--glass-bg); cursor: pointer; color: var(--text-primary); transition: all var(--transition); }
.theme-toggle:hover { transform: rotate(15deg) scale(1.08); background: var(--chip-bg); }
.nav-toggle { display: none; }

/* Buttons */
.btn { display: inline-flex; align-items: center; justify-content: center; gap: 0.5rem; padding: 0.65rem 1.3rem; border-radius: 12px; font-weight: 600; font-size: 0.95rem; font-family: inherit; border: none; cursor: pointer; transition: all var(--transition); white-space: nowrap; }
.btn-primary { background: var(--grad-primary); color: white; box-shadow: 0 4px 16px rgba(59,130,246,0.35); }
.btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(59,130,246,0.45); }
.btn-ghost { background: var(--glass-bg); border: 1px solid var(--glass-border); color: var(--text-primary); }
.btn-ghost:hover { background: var(--chip-bg); transform: translateY(-1px); }
.btn-accent { background: var(--grad-accent); color: white; box-shadow: 0 4px 16px rgba(20,184,166,0.35); }
.btn-danger { background: var(--c-error-500); color: white; }
.btn-danger:hover { filter: brightness(1.1); transform: translateY(-1px); }
.btn-sm { padding: 0.45rem 0.85rem; font-size: 0.85rem; }
.btn:disabled { opacity: 0.5; cursor: not-allowed; transform: none !important; }

/* Hero */
.hero { min-height: 100vh; display: flex; align-items: center; justify-content: center; text-align: center; padding: 6rem 1.5rem 3rem; position: relative; }
.hero-content { max-width: 820px; }
.hero-badge { display: inline-flex; align-items: center; gap: 0.5rem; padding: 0.4rem 1rem; border-radius: 999px; background: var(--chip-bg); color: var(--chip-text); font-size: 0.85rem; font-weight: 600; margin-bottom: 1.5rem; border: 1px solid var(--glass-border); }
.hero h1 { margin-bottom: 1.2rem; }
.hero p { font-size: 1.15rem; max-width: 620px; margin: 0 auto 2rem; }
.hero-actions { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; }
.hero-stats { display: flex; gap: 2.5rem; justify-content: center; margin-top: 3rem; flex-wrap: wrap; }
.hero-stat { text-align: center; }
.hero-stat-num { font-size: 2rem; font-weight: 800; }
.hero-stat-label { font-size: 0.85rem; color: var(--text-muted); }

/* Section */
.section { padding: 4rem 1.5rem; max-width: 1280px; margin: 0 auto; }
.section-header { text-align: center; margin-bottom: 3rem; }
.section-header h2 { margin-bottom: 0.75rem; }
.section-header p { max-width: 600px; margin: 0 auto; }
.section-tag { display: inline-block; padding: 0.3rem 0.9rem; border-radius: 999px; background: var(--chip-bg); color: var(--chip-text); font-size: 0.8rem; font-weight: 600; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 0.05em; }

/* Cards */
.cards-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 1.5rem; }
.ds-card { padding: 1.5rem; cursor: pointer; transition: all var(--transition); position: relative; overflow: hidden; }
.ds-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 4px; background: var(--grad-primary); opacity: 0; transition: opacity var(--transition); }
.ds-card:hover { transform: translateY(-6px); box-shadow: var(--glass-shadow-hover); }
.ds-card:hover::before { opacity: 1; }
.ds-card-icon { width: 52px; height: 52px; display: grid; place-items: center; border-radius: 14px; background: var(--chip-bg); color: var(--chip-text); margin-bottom: 1rem; }
.ds-card h3 { margin-bottom: 0.5rem; }
.ds-card p { font-size: 0.9rem; margin-bottom: 1rem; }
.ds-card-meta { display: flex; gap: 0.5rem; flex-wrap: wrap; }
.chip { padding: 0.25rem 0.7rem; border-radius: 999px; background: var(--chip-bg); color: var(--chip-text); font-size: 0.75rem; font-weight: 600; }

/* Toolbar */
.toolbar { display: flex; gap: 1rem; margin-bottom: 2rem; flex-wrap: wrap; align-items: center; }
.search-box { flex: 1; min-width: 240px; position: relative; }
.search-box input { width: 100%; padding: 0.75rem 1rem 0.75rem 2.6rem; border-radius: 12px; border: 1px solid var(--input-border); background: var(--input-bg); color: var(--text-primary); font-family: inherit; font-size: 0.95rem; transition: all var(--transition); }
.search-box input:focus { outline: none; border-color: var(--c-primary-500); box-shadow: 0 0 0 3px rgba(59,130,246,0.15); }
.search-box svg { position: absolute; left: 0.85rem; top: 50%; transform: translateY(-50%); color: var(--text-muted); }
.filter-pills { display: flex; gap: 0.5rem; flex-wrap: wrap; }
.filter-pill { padding: 0.5rem 1rem; border-radius: 999px; border: 1px solid var(--input-border); background: var(--input-bg); color: var(--text-secondary); font-size: 0.85rem; font-weight: 500; cursor: pointer; transition: all var(--transition); }
.filter-pill.active { background: var(--grad-primary); color: white; border-color: transparent; }

/* Modal */
.modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); backdrop-filter: blur(6px); z-index: 200; display: none; align-items: center; justify-content: center; padding: 1rem; animation: fadeIn 0.2s ease; }
.modal-overlay.open { display: flex; }
.modal { width: 100%; max-width: 1100px; max-height: 92vh; overflow: hidden; display: flex; flex-direction: column; animation: slideUp 0.3s cubic-bezier(0.4,0,0.2,1); }
.modal-header { padding: 1.25rem 1.5rem; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid var(--glass-border); flex-shrink: 0; }
.modal-header h3 { display: flex; align-items: center; gap: 0.6rem; }
.modal-close { width: 36px; height: 36px; display: grid; place-items: center; border-radius: 10px; border: none; background: var(--chip-bg); color: var(--text-primary); cursor: pointer; transition: all var(--transition); }
.modal-close:hover { background: var(--c-error-500); color: white; }
.modal-body { padding: 1.5rem; overflow-y: auto; flex: 1; }
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
@keyframes slideUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }

.icon-btn { width: 36px; height: 36px; display: grid; place-items: center; border-radius: 10px; border: 1px solid var(--input-border); background: var(--input-bg); color: var(--text-secondary); cursor: pointer; transition: all var(--transition); }
.icon-btn:hover { color: var(--text-primary); background: var(--chip-bg); }
.icon-btn.danger:hover { background: var(--c-error-500); color: white; border-color: transparent; }

/* Tabs */
.tabs { display: flex; gap: 0.25rem; border-bottom: 1px solid var(--glass-border); margin-bottom: 1.5rem; overflow-x: auto; padding-bottom: 1px; }
.tab { padding: 0.7rem 1.1rem; border: none; background: transparent; color: var(--text-secondary); font-weight: 600; font-size: 0.9rem; cursor: pointer; border-bottom: 2px solid transparent; transition: all var(--transition); white-space: nowrap; font-family: inherit; }
.tab:hover { color: var(--text-primary); }
.tab.active { color: var(--c-primary-600); border-bottom-color: var(--c-primary-500); }
[data-theme='dark'] .tab.active { color: var(--c-primary-300); }
.tab-panel { display: none; animation: fadeIn 0.25s ease; }
.tab-panel.active { display: block; }

/* Theory */
.theory-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1.5rem; }
@media (max-width: 700px) { .theory-grid { grid-template-columns: 1fr; } }
.theory-block { padding: 1.1rem; border-radius: var(--radius-md); background: var(--card-bg); border: 1px solid var(--card-border); }
.theory-block h4 { margin-bottom: 0.6rem; color: var(--c-primary-600); }
[data-theme='dark'] .theory-block h4 { color: var(--c-primary-300); }
.theory-block ul { padding-left: 1.2rem; color: var(--text-secondary); }
.theory-block li { margin-bottom: 0.3rem; font-size: 0.9rem; }

/* Complexity table */
.complexity-table { width: 100%; border-collapse: collapse; font-size: 0.88rem; border-radius: var(--radius-md); overflow: hidden; background: var(--card-bg); border: 1px solid var(--table-border); }
.complexity-table th, .complexity-table td { padding: 0.7rem 0.9rem; text-align: left; border-bottom: 1px solid var(--table-border); }
.complexity-table th { background: var(--chip-bg); color: var(--chip-text); font-weight: 700; font-size: 0.82rem; text-transform: uppercase; letter-spacing: 0.03em; }
.complexity-table tbody tr:nth-child(even) { background: var(--table-stripe); }
.complexity-table tr:last-child td { border-bottom: none; }
.complexity-badge { display: inline-block; padding: 0.15rem 0.55rem; border-radius: 6px; font-family: var(--font-mono); font-size: 0.8rem; font-weight: 600; }
.cx-best { background: rgba(34,197,94,0.15); color: #16a34a; }
.cx-good { background: rgba(245,158,11,0.15); color: #d97706; }
.cx-bad { background: rgba(239,68,68,0.15); color: #dc2626; }
[data-theme='dark'] .cx-best { color: #4ade80; } [data-theme='dark'] .cx-good { color: #fbbf24; } [data-theme='dark'] .cx-bad { color: #f87171; }

/* ===================== Simulator ===================== */
.sim-layout { display: grid; grid-template-columns: 280px 1fr; gap: 1.25rem; }
@media (max-width: 820px) { .sim-layout { grid-template-columns: 1fr; } }
.sim-controls { padding: 1.1rem; display: flex; flex-direction: column; gap: 0.75rem; }
.sim-controls h4 { margin-bottom: 0.25rem; }
.ctrl { display: flex; flex-direction: column; gap: 0.4rem; }
.ctrl label { font-size: 0.82rem; font-weight: 600; color: var(--text-secondary); }
.ctrl input, .ctrl select { padding: 0.55rem 0.7rem; border-radius: 9px; border: 1px solid var(--input-border); background: var(--input-bg); color: var(--text-primary); font-family: inherit; font-size: 0.9rem; }
.ctrl input:focus, .ctrl select:focus { outline: none; border-color: var(--c-primary-500); box-shadow: 0 0 0 3px rgba(59,130,246,0.15); }
.btn-row { display: flex; gap: 0.4rem; flex-wrap: wrap; }
.btn-row .btn { flex: 1; min-width: 0; }
.sim-stage { padding: 1rem; display: flex; flex-direction: column; gap: 0.75rem; min-height: 420px; }
.sim-svg-wrap { flex: 1; min-height: 280px; border-radius: var(--radius-md); background: linear-gradient(var(--table-stripe) 1px, transparent 1px) 0 0 / 24px 24px, linear-gradient(90deg, var(--table-stripe) 1px, transparent 1px) 0 0 / 24px 24px; border: 1px solid var(--table-border); position: relative; overflow: hidden; }
.sim-svg { width: 100%; height: 100%; display: block; color: var(--text-secondary); }
.sim-output { padding: 0.9rem 1rem; border-radius: var(--radius-md); background: var(--code-bg); color: var(--code-text); font-family: var(--font-mono); font-size: 0.85rem; min-height: 70px; max-height: 160px; overflow-y: auto; white-space: pre-wrap; border: 1px solid var(--table-border); }
.log-line { padding: 0.15rem 0; }
.log-info { color: var(--c-primary-600); } [data-theme='dark'] .log-info { color: var(--c-primary-300); }
.log-success { color: var(--c-success-500); } .log-warn { color: var(--c-warning-500); } .log-error { color: var(--c-error-500); }
.sim-stats { display: flex; gap: 1rem; font-size: 0.82rem; color: var(--text-muted); flex-wrap: wrap; }
.sim-stats span { font-family: var(--font-mono); }
.explanation-panel { padding: 0.9rem 1rem; border-radius: var(--radius-md); background: var(--card-bg); border: 1px solid var(--card-border); font-size: 0.88rem; }
.explanation-panel h4 { margin-bottom: 0.4rem; color: var(--c-primary-600); }
[data-theme='dark'] .explanation-panel h4 { color: var(--c-primary-300); }
.explanation-panel p { font-size: 0.88rem; }

/* Animation controls */
.anim-controls { display: flex; align-items: center; gap: 0.6rem; padding: 0.6rem 0.8rem; border-radius: var(--radius-md); background: var(--card-bg); border: 1px solid var(--card-border); flex-wrap: wrap; }
.anim-btn { width: 36px; height: 36px; display: grid; place-items: center; border-radius: 9px; border: 1px solid var(--input-border); background: var(--input-bg); color: var(--text-primary); cursor: pointer; transition: all var(--transition); }
.anim-btn:hover { background: var(--chip-bg); }
.anim-play { background: var(--grad-primary); color: white; border: none; }
.anim-play:hover { filter: brightness(1.1); }
.anim-reset:hover { background: var(--c-error-500); color: white; border-color: transparent; }
.anim-speed { display: flex; align-items: center; gap: 0.4rem; font-size: 0.8rem; color: var(--text-secondary); }
.anim-speed input[type=range] { width: 90px; accent-color: var(--c-primary-500); }
.anim-speed-val { font-family: var(--font-mono); min-width: 28px; }
.anim-progress { flex: 1; min-width: 80px; height: 6px; border-radius: 999px; background: var(--table-border); overflow: hidden; }
.anim-progress-fill { height: 100%; width: 0; background: var(--grad-primary); transition: width 0.2s ease; }
.anim-step-label { font-size: 0.78rem; color: var(--text-muted); width: 100%; }

/* Code panel */
.code-panel { background: var(--code-bg); border: 1px solid var(--table-border); border-radius: var(--radius-md); overflow: hidden; margin-bottom: 1rem; }
.code-panel-header { padding: 0.6rem 1rem; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid var(--table-border); font-size: 0.85rem; font-weight: 600; }
.code-block { padding: 1rem; font-family: var(--font-mono); font-size: 0.85rem; line-height: 1.6; overflow-x: auto; color: var(--code-text); white-space: pre; }
.code-block .kw { color: #c084fc; } .code-block .fn { color: #60a5fa; } .code-block .str { color: #4ade80; } .code-block .num { color: #fbbf24; } .code-block .cmt { color: #64748b; font-style: italic; }
[data-theme='light'] .code-block .kw { color: #7c3aed; } [data-theme='light'] .code-block .fn { color: #1d4ed8; } [data-theme='light'] .code-block .str { color: #059669; } [data-theme='light'] .code-block .num { color: #b45309; } [data-theme='light'] .code-block .cmt { color: #6b7280; }

/* Quiz */
.quiz-card { padding: 1.5rem; }
.quiz-question { font-size: 1.05rem; font-weight: 600; margin-bottom: 1rem; }
.quiz-options { display: flex; flex-direction: column; gap: 0.6rem; }
.quiz-option { padding: 0.8rem 1rem; border-radius: 12px; border: 2px solid var(--input-border); background: var(--input-bg); color: var(--text-primary); font-family: inherit; font-size: 0.95rem; cursor: pointer; text-align: left; transition: all var(--transition); }
.quiz-option:hover { border-color: var(--c-primary-500); }
.quiz-option.correct { border-color: var(--c-success-500); background: rgba(34,197,94,0.12); color: var(--c-success-500); }
.quiz-option.wrong { border-color: var(--c-error-500); background: rgba(239,68,68,0.12); color: var(--c-error-500); }
.quiz-option:disabled { cursor: default; }
.quiz-progress { display: flex; gap: 0.4rem; margin-bottom: 1rem; }
.quiz-progress-dot { flex: 1; height: 5px; border-radius: 999px; background: var(--table-border); transition: background var(--transition); }
.quiz-progress-dot.done { background: var(--c-primary-500); } .quiz-progress-dot.current { background: var(--c-accent-500); }

/* History */
.history-list { display: flex; flex-direction: column; gap: 0.6rem; }
.history-item { padding: 0.85rem 1rem; border-radius: 12px; background: var(--card-bg); border: 1px solid var(--card-border); display: flex; align-items: center; justify-content: space-between; gap: 1rem; transition: all var(--transition); }
.history-item:hover { box-shadow: var(--shadow-sm); }
.history-info { flex: 1; min-width: 0; }
.history-title { font-weight: 600; font-size: 0.92rem; }
.history-meta { font-size: 0.78rem; color: var(--text-muted); }
.history-actions { display: flex; gap: 0.4rem; }
.empty-state { text-align: center; padding: 3rem 1rem; color: var(--text-muted); }
.empty-state svg { margin: 0 auto 1rem; opacity: 0.5; display: block; }

/* Flowchart */
.flowchart-wrap { padding: 1.5rem; overflow-x: auto; }
.flowchart { display: flex; align-items: center; gap: 0; min-width: max-content; padding: 1rem 0; }
.flow-node { padding: 0.7rem 1.1rem; border-radius: 12px; background: var(--glass-bg-strong); border: 1px solid var(--glass-border); font-weight: 600; font-size: 0.88rem; text-align: center; min-width: 120px; box-shadow: var(--shadow-sm); transition: all var(--transition); }
.flow-node:hover { transform: scale(1.05); box-shadow: var(--shadow-md); }
.flow-node.start { background: var(--grad-primary); color: white; border: none; }
.flow-node.end { background: var(--grad-accent); color: white; border: none; }
.flow-node.decision { border-radius: 999px; background: var(--chip-bg); color: var(--chip-text); }
.flow-arrow { flex-shrink: 0; color: var(--text-muted); margin: 0 0.3rem; }
.flow-branch { display: flex; flex-direction: column; gap: 0.6rem; }

/* Footer */
.footer { padding: 3rem 1.5rem 2rem; text-align: center; border-top: 1px solid var(--glass-border); margin-top: 3rem; }
.footer p { font-size: 0.88rem; color: var(--text-muted); }

/* Toast */
.toast-container { position: fixed; bottom: 1.5rem; right: 1.5rem; z-index: 300; display: flex; flex-direction: column; gap: 0.6rem; }
.toast { padding: 0.85rem 1.2rem; border-radius: 12px; background: var(--glass-bg-strong); backdrop-filter: blur(16px); border: 1px solid var(--glass-border); box-shadow: var(--shadow-lg); font-size: 0.9rem; font-weight: 500; display: flex; align-items: center; gap: 0.6rem; animation: toastIn 0.3s ease; max-width: 340px; }
.toast.success { border-left: 4px solid var(--c-success-500); }
.toast.error { border-left: 4px solid var(--c-error-500); }
.toast.info { border-left: 4px solid var(--c-primary-500); }
@keyframes toastIn { from { opacity: 0; transform: translateX(40px); } to { opacity: 1; transform: translateX(0); } }

/* Responsive */
@media (max-width: 860px) {
  .nav-links { position: fixed; top: 70px; right: 1rem; left: 1rem; flex-direction: column; align-items: stretch; padding: 1rem; border-radius: var(--radius-lg); background: var(--glass-bg-strong); backdrop-filter: blur(20px); border: 1px solid var(--glass-border); box-shadow: var(--shadow-lg); transform: translateY(-20px); opacity: 0; pointer-events: none; transition: all var(--transition); }
  .nav-links.open { transform: translateY(0); opacity: 1; pointer-events: auto; }
  .nav-toggle { display: grid; }
  .hero-stats { gap: 1.5rem; }
}

::-webkit-scrollbar { width: 10px; height: 10px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: var(--table-border); border-radius: 999px; }
::-webkit-scrollbar-thumb:hover { background: var(--text-muted); }

.text-center { text-align: center; } .mt-2 { margin-top: 1rem; } .mt-3 { margin-top: 1.5rem; }
.flex { display: flex; } .gap-1 { gap: 0.5rem; } .gap-2 { gap: 1rem; } .wrap { flex-wrap: wrap; }
