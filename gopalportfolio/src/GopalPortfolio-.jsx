import { useState, useEffect, useRef } from "react";

const EXPERIENCE = [
  {
    company: "ZS Associates",
    role: "Business Technology Associate",
    period: "May 2026 – Full-time",
    badge: "INCOMING",
    desc: "Accepted full-time offer as a Business Technology Associate. Joining end of May 2026 — applying analytical and technical skills to deliver data-driven business solutions for global clients across life sciences and consulting.",
    tags: ["Business Technology", "Data Analytics", "Consulting"],
  },
  {
    company: "Rensil Solutions",
    role: "Quant Analyst",
    period: "Jan 2026 – Present",
    desc: "Applying advanced mathematical, statistical, and programming techniques to analyze financial markets, price complex securities, and manage risk across Indian equity and forex markets.",
    tags: ["Python", "Rust", "NSE Data", "Risk Modeling"],
  },
  {
    company: "MegaScale",
    role: "Data Science Intern",
    period: "May – Jun 2025",
    desc: "Built automated data pipelines for financial compliance monitoring, reducing manual oversight by 35%. Developed scalable APIs using Flask and FastAPI, cutting response time by 40%.",
    tags: ["Python", "FastAPI", "Flask", "MongoDB", "Selenium"],
  },
];

const PROJECTS = [
  {
    num: "01",
    title: "Enhanced Intraday Trading Algorithm",
    desc: "Real-time momentum trading system monitoring 700+ NSE stocks via WebSocket feeds. Fully automated entry-exit execution with threshold-based signals and volume validation to prevent slippage.",
    metrics: [["Forecast Accuracy", "75%+"], ["Daily Returns", "~1%"], ["Stocks Tracked", "700+"], ["Execution", "Auto"]],
    stack: ["Python", "NumPy", "Rust", "FYERS API", "WebSocket"],
    link: null,
  },
  {
    num: "02",
    title: "Rust Parallel Backtesting Engine",
    desc: "High-performance backtesting framework processing millions of parameter combinations across large datasets. Computes Sharpe ratio, max drawdown, expectancy, and win rates.",
    metrics: [["Speedup vs Python", "~10×"], ["Param Combos", "M+"], ["Universe", "700+ Stocks"]],
    stack: ["Rust", "Parallel Processing", "CSV Pipeline", "NSE Data"],
    link: null,
  },
  {
    num: "03",
    title: "Risk Segmentation & Cohort Analysis",
    desc: "Python + SQL cohort analysis system for user segmentation, enabling marketing teams to track retention metrics and run ROI-focused campaigns.",
    metrics: [["Method", "Cohort SQL"], ["Output", "ROI Insights"]],
    stack: ["Python", "SQL", "Pandas", "Visualization"],
    link: "https://github.com/GopalD07/User-Cohort-System-with-Advanced-Analytics",
  },
  {
    num: "04",
    title: "Compliance & Pricing Web Scraper",
    desc: "Flask app scraping Amazon & Flipkart for price comparison. Supported automated compliance monitoring for financial datasets.",
    metrics: [["Manual Oversight", "−35%"], ["API Response", "−40%"]],
    stack: ["Python", "Selenium", "Flask", "FastAPI", "MongoDB"],
    link: "https://github.com/GopalD07/scrapper",
  },
];

const SKILLS_DATA = [
  { label: "Languages",       items: ["Python", "Rust", "MATLAB", "SQL"] },
  { label: "Quant & Trading", items: ["Algo Trading", "Backtesting", "Risk Management", "HFT Systems", "Options Pricing"] },
  { label: "Data & ML",       items: ["NumPy / Pandas", "Scikit-learn", "Statistical Modeling", "Data Pipelines", "ML"] },
  { label: "APIs & Infra",    items: ["FYERS API", "GROWW API", "WebSocket", "Flask / FastAPI", "MongoDB"] },
  { label: "Visualization",   items: ["Tableau", "Dashboards", "KPI Design", "Excel"] },
  { label: "Finance",         items: ["Financial Markets", "Behavioral Finance", "Financial Statements", "CFA L1 (Aspirant)"] },
];

// ── Fade on scroll ──────────────────────────────────────────────────────────
function FadeUp({ children, delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0px)" : "translateY(28px)",
      transition: `opacity 0.65s ease ${delay}s, transform 0.65s ease ${delay}s`,
    }}>{children}</div>
  );
}

// ── Nav ─────────────────────────────────────────────────────────────────────
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 999,
      height: 68,
      background: scrolled ? "rgba(0,0,0,0.92)" : "transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      borderBottom: scrolled ? "1px solid #222" : "1px solid transparent",
      transition: "all 0.3s ease",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "0 56px",
    }}>
      <span style={{ fontFamily: "'DM Serif Display', serif", fontSize: "20px", color: "#fff", letterSpacing: "-0.3px" }}>
        Gopal Devmurari
      </span>
      <div style={{ display: "flex", gap: "36px", alignItems: "center" }}>
        {["work", "projects", "skills", "contact"].map(s => (
          <a key={s} href={`#${s}`} style={{
            fontFamily: "'DM Mono', monospace", fontSize: "12px",
            color: "#aaa", textDecoration: "none", letterSpacing: "0.8px",
            textTransform: "capitalize", transition: "color 0.2s",
          }}
            onMouseEnter={e => e.currentTarget.style.color = "#fff"}
            onMouseLeave={e => e.currentTarget.style.color = "#aaa"}
          >{s}</a>
        ))}
        <a href="mailto:gopaldevmurari20@gmail.com" style={{
          fontFamily: "'DM Mono', monospace", fontSize: "12px",
          background: "#fff", color: "#000", padding: "10px 22px",
          borderRadius: "100px", textDecoration: "none",
          transition: "background 0.2s, color 0.2s",
        }}
          onMouseEnter={e => { e.currentTarget.style.background = "#ddd"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "#fff"; }}
        >Hire Me</a>
      </div>
    </nav>
  );
}

// ── Main ────────────────────────────────────────────────────────────────────
export default function Portfolio() {
  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Mono:wght@400;500&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        ::selection { background: #fff; color: #000; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-thumb { background: #444; border-radius: 4px; }

        /* chips on dark bg */
        .chip-dark {
          display: inline-block; font-family: 'DM Mono', monospace;
          font-size: 12px; padding: 5px 14px; border-radius: 100px;
          background: #1a1a1a; color: #aaa; margin: 4px 4px 4px 0; letter-spacing: 0.3px;
          border: 1px solid #2a2a2a;
        }
        /* chips on light bg */
        .chip-light {
          display: inline-block; font-family: 'DM Mono', monospace;
          font-size: 12px; padding: 5px 14px; border-radius: 100px;
          background: #f0f0ec; color: #555; margin: 4px 4px 4px 0; letter-spacing: 0.3px;
        }

        /* project card on dark bg */
        .pcard-dark {
          background: #0d0d0d; border-radius: 16px; padding: 38px;
          border: 1px solid #222; height: 100%;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .pcard-dark:hover { transform: translateY(-5px); box-shadow: 0 20px 60px rgba(255,255,255,0.05); }

        /* project card on light bg */
        .pcard-light {
          background: #fff; border-radius: 16px; padding: 38px;
          border: 1px solid #e8e8e4; height: 100%;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .pcard-light:hover { transform: translateY(-5px); box-shadow: 0 20px 60px rgba(0,0,0,0.08); }

        .metric-dark  { border-left: 2px solid #333; padding-left: 16px; }
        .metric-light { border-left: 2px solid #e0e0e0; padding-left: 16px; }

        @keyframes hIn { from { opacity:0; transform:translateY(32px); } to { opacity:1; transform:translateY(0); } }
        .h1 { animation: hIn 0.8s ease 0.1s both; }
        .h2 { animation: hIn 0.8s ease 0.25s both; }
        .h3 { animation: hIn 0.8s ease 0.4s both; }
        .h4 { animation: hIn 0.8s ease 0.55s both; }
        .h5 { animation: hIn 0.8s ease 0.7s both; }

        .exp-row {
          display: grid; grid-template-columns: 240px 1fr;
          gap: 56px; padding: 56px 0;
        }
      `}</style>

      <Nav />

      {/* ══ HERO — BLACK ══ */}
      <section style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", padding: "130px 56px 90px", maxWidth: "1140px", margin: "0 auto", background: "#000" }}>
        {/* force full-width black bg */}
        <div style={{ position: "fixed", inset: 0, background: "#000", zIndex: -1 }} />

        <p className="h1" style={{ fontFamily: "'DM Mono', monospace", fontSize: "13px", color: "#666", letterSpacing: "3px", textTransform: "uppercase", marginBottom: "32px" }}>
          Quant Finance · Algo Trading · ECE @ Nirma University
        </p>

        <h1 className="h2" style={{
          fontFamily: "'DM Serif Display', serif",
          fontSize: "clamp(52px, 8vw, 96px)",
          lineHeight: 1.04, letterSpacing: "-3px",
          color: "#fff", fontWeight: 400, maxWidth: "820px",
        }}>
          Building the systems<br />
          <span style={{ color: "#555", fontStyle: "italic" }}>behind the trades.</span>
        </h1>

        <p className="h3" style={{ marginTop: "36px", fontSize: "18px", color: "#888", maxWidth: "520px", lineHeight: 1.85, fontWeight: 300 }}>
          I'm Gopal — a final-year ECE student & quant analyst building high-performance algorithmic trading systems in Python & Rust for Indian equity markets. Incoming BTA at ZS Associates. CFA L1 aspirant.
        </p>

        <div className="h4" style={{ display: "flex", gap: "14px", marginTop: "44px", flexWrap: "wrap" }}>
          <a href="#projects" style={{ fontFamily: "'DM Mono', monospace", fontSize: "13px", background: "#fff", color: "#000", padding: "14px 30px", borderRadius: "100px", textDecoration: "none" }}>View Projects →</a>
          <a href="https://www.linkedin.com/in/gopal-devmurari/" target="_blank" style={{ fontFamily: "'DM Mono', monospace", fontSize: "13px", border: "1px solid #333", color: "#aaa", padding: "14px 30px", borderRadius: "100px", textDecoration: "none" }}>LinkedIn ↗</a>
          <a href="https://github.com/GopalD07" target="_blank" style={{ fontFamily: "'DM Mono', monospace", fontSize: "13px", border: "1px solid #333", color: "#aaa", padding: "14px 30px", borderRadius: "100px", textDecoration: "none" }}>GitHub ↗</a>
        </div>

        <div className="h5" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", marginTop: "90px", paddingTop: "52px", borderTop: "1px solid #1e1e1e", gap: "16px" }}>
          {[
            ["75%+",  "Price Forecast Accuracy"],
            ["~1%",   "Daily Intraday Returns"],
            ["700+",  "NSE Stocks Monitored"],
            ["100%",  "Automated Entry-Exit"],
          ].map(([v, l]) => (
            <div key={l}>
              <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: "40px", letterSpacing: "-1.5px", color: "#fff" }}>{v}</div>
              <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "12px", color: "#555", marginTop: "8px", lineHeight: 1.5 }}>{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ══ EXPERIENCE — WHITE ══ */}
      <section id="work" style={{ background: "#fff", padding: "0 0" }}>
        <div style={{ maxWidth: "1140px", margin: "0 auto", padding: "120px 56px" }}>
          <FadeUp>
            <div style={{ display: "flex", alignItems: "baseline", gap: "16px", marginBottom: "72px" }}>
              <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "12px", color: "#ccc", letterSpacing: "2px" }}>02</span>
              <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "48px", letterSpacing: "-1.5px", fontWeight: 400, color: "#111" }}>Experience</h2>
            </div>
          </FadeUp>

          {EXPERIENCE.map((e, i) => (
            <FadeUp key={e.company} delay={i * 0.1}>
              <div className="exp-row" style={{ borderTop: "1px solid #e8e8e4" }}>
                <div>
                  <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "12px", color: "#bbb", marginBottom: "12px" }}>{e.period}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
                    <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: "24px", fontWeight: 400, color: "#111" }}>{e.company}</div>
                    {e.badge && (
                      <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "10px", background: "#111", color: "#fff", padding: "4px 12px", borderRadius: "100px", letterSpacing: "1.5px" }}>
                        {e.badge}
                      </span>
                    )}
                  </div>
                  <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "13px", color: "#999", marginTop: "6px" }}>{e.role}</div>
                </div>
                <div>
                  <p style={{ fontSize: "16px", color: "#555", lineHeight: 1.85, marginBottom: "22px", maxWidth: "540px" }}>{e.desc}</p>
                  <div>{e.tags.map(t => <span key={t} className="chip-light">{t}</span>)}</div>
                </div>
              </div>
            </FadeUp>
          ))}

          {/* Education */}
          <FadeUp delay={0.1}>
            <div style={{ borderTop: "1px solid #e8e8e4", paddingTop: "56px" }}>
              <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "12px", color: "#bbb", letterSpacing: "2.5px", textTransform: "uppercase", marginBottom: "32px" }}>Education</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
                {[
                  { inst: "Nirma University",    deg: "B.Tech — ECE + Data Science", yr: "2022–2026", grade: "CGPA 7.57" },
                  { inst: "Hiramani School",      deg: "12th GSEB",                   yr: "2022",      grade: "76.61%" },
                  { inst: "Sarsvati Vidyamandir", deg: "10th GSEB",                   yr: "2020",      grade: "90.66%" },
                ].map(e => (
                  <div key={e.inst} style={{ padding: "28px", background: "#f7f7f5", borderRadius: "14px", border: "1px solid #ebebea" }}>
                    <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "12px", color: "#bbb", marginBottom: "10px" }}>{e.yr}</div>
                    <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: "20px", fontWeight: 400, marginBottom: "6px", color: "#111" }}>{e.inst}</div>
                    <div style={{ fontSize: "14px", color: "#888", marginBottom: "16px" }}>{e.deg}</div>
                    <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "15px", color: "#111", fontWeight: 500 }}>{e.grade}</div>
                  </div>
                ))}
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ══ PROJECTS — BLACK ══ */}
      <section id="projects" style={{ background: "#000" }}>
        <div style={{ maxWidth: "1140px", margin: "0 auto", padding: "120px 56px" }}>
          <FadeUp>
            <div style={{ display: "flex", alignItems: "baseline", gap: "16px", marginBottom: "72px" }}>
              <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "12px", color: "#444", letterSpacing: "2px" }}>03</span>
              <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "48px", letterSpacing: "-1.5px", fontWeight: 400, color: "#fff" }}>Projects</h2>
            </div>
          </FadeUp>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
            {PROJECTS.map((p, i) => (
              <FadeUp key={p.num} delay={i * 0.08}>
                <div className="pcard-dark">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "22px" }}>
                    <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "12px", color: "#444" }}>{p.num}</span>
                    {p.link && (
                      <a href={p.link} target="_blank" style={{ fontFamily: "'DM Mono', monospace", fontSize: "11px", color: "#666", textDecoration: "none", border: "1px solid #2a2a2a", padding: "5px 14px", borderRadius: "100px" }}>GitHub ↗</a>
                    )}
                  </div>
                  <h3 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "24px", fontWeight: 400, letterSpacing: "-0.5px", marginBottom: "14px", lineHeight: 1.3, color: "#fff" }}>{p.title}</h3>
                  <p style={{ fontSize: "14px", color: "#777", lineHeight: 1.85, marginBottom: "28px" }}>{p.desc}</p>
                  <div style={{ display: "flex", gap: "24px", marginBottom: "28px", flexWrap: "wrap" }}>
                    {p.metrics.map(([lbl, val]) => (
                      <div key={lbl} className="metric-dark">
                        <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: "22px", letterSpacing: "-0.5px", color: "#fff" }}>{val}</div>
                        <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "10px", color: "#555", marginTop: "3px" }}>{lbl}</div>
                      </div>
                    ))}
                  </div>
                  <div style={{ borderTop: "1px solid #1a1a1a", paddingTop: "20px" }}>
                    {p.stack.map(s => <span key={s} className="chip-dark">{s}</span>)}
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ══ SKILLS — WHITE ══ */}
      <section id="skills" style={{ background: "#fff" }}>
        <div style={{ maxWidth: "1140px", margin: "0 auto", padding: "120px 56px" }}>
          <FadeUp>
            <div style={{ display: "flex", alignItems: "baseline", gap: "16px", marginBottom: "72px" }}>
              <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "12px", color: "#ccc", letterSpacing: "2px" }}>04</span>
              <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "48px", letterSpacing: "-1.5px", fontWeight: 400, color: "#111" }}>Skills</h2>
            </div>
          </FadeUp>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)" }}>
            {SKILLS_DATA.map((s, i) => (
              <FadeUp key={s.label} delay={i * 0.07}>
                <div style={{ padding: "36px 30px", borderTop: "1px solid #e8e8e4", borderRight: i % 3 !== 2 ? "1px solid #e8e8e4" : "none" }}>
                  <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "11px", color: "#bbb", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: "18px" }}>{s.label}</div>
                  {s.items.map(item => (
                    <div key={item} style={{ fontSize: "15px", color: "#333", padding: "9px 0", borderBottom: "1px solid #f3f3f0" }}>{item}</div>
                  ))}
                </div>
              </FadeUp>
            ))}
          </div>

          {/* Certifications */}
          <FadeUp delay={0.2}>
            <div style={{ marginTop: "72px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
              {[
                { title: "Financial Markets", from: "Yale University", tags: ["Finance", "Behavioral Finance", "Markets"] },
                { title: "Intro to Financial Accounting", from: "Online Certification", tags: ["Balance Sheet", "Cash Flow", "Income Statement"] },
              ].map(c => (
                <div key={c.title} style={{ padding: "30px", background: "#f7f7f5", borderRadius: "14px", border: "1px solid #ececea" }}>
                  <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "12px", color: "#bbb", marginBottom: "8px" }}>{c.from}</div>
                  <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: "20px", fontWeight: 400, marginBottom: "16px", color: "#111" }}>{c.title}</div>
                  <div>{c.tags.map(t => <span key={t} className="chip-light">{t}</span>)}</div>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ══ CONTACT — BLACK ══ */}
      <section id="contact" style={{ background: "#000" }}>
        <div style={{ maxWidth: "1140px", margin: "0 auto", padding: "120px 56px" }}>
          <FadeUp>
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: "12px", color: "#444", letterSpacing: "3px", textTransform: "uppercase", marginBottom: "28px" }}>05 — Let's Talk</p>
            <h2 style={{
              fontFamily: "'DM Serif Display', serif",
              fontSize: "clamp(42px, 6vw, 72px)",
              fontWeight: 400, letterSpacing: "-2px", lineHeight: 1.1,
              color: "#fff", maxWidth: "600px", marginBottom: "44px",
            }}>
              Open to quant roles &amp;{" "}
              <span style={{ color: "#555", fontStyle: "italic" }}>collaborations.</span>
            </h2>
            <p style={{ fontSize: "17px", color: "#666", maxWidth: "460px", lineHeight: 1.85, marginBottom: "60px", fontWeight: 300 }}>
              Graduating 2026 — joining ZS Associates as a Business Technology Associate in May. Open to quant research collaborations and side projects in financial technology. Based in Ahmedabad, India.
            </p>
          </FadeUp>

          <FadeUp delay={0.15}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "14px", maxWidth: "620px", marginBottom: "72px" }}>
              {[
                { label: "Email",    val: "gopaldevmurari20@gmail.com", href: "mailto:gopaldevmurari20@gmail.com" },
                { label: "Phone",    val: "+91-88665-53468",            href: "tel:+918866553468" },
                { label: "LinkedIn", val: "gopal-devmurari",            href: "https://www.linkedin.com/in/gopal-devmurari/" },
                { label: "GitHub",   val: "GopalD07",                   href: "https://github.com/GopalD07" },
              ].map(c => (
                <div key={c.label} style={{ padding: "22px 24px", border: "1px solid #1e1e1e", borderRadius: "12px" }}>
                  <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "10px", color: "#444", marginBottom: "8px", letterSpacing: "1.5px", textTransform: "uppercase" }}>{c.label}</div>
                  <a href={c.href} target="_blank" style={{ fontFamily: "'DM Mono', monospace", fontSize: "14px", color: "#888", textDecoration: "none", transition: "color 0.2s" }}
                    onMouseEnter={e => e.currentTarget.style.color = "#fff"}
                    onMouseLeave={e => e.currentTarget.style.color = "#888"}
                  >{c.val}</a>
                </div>
              ))}
            </div>
          </FadeUp>

          <FadeUp delay={0.25}>
            <div style={{ borderTop: "1px solid #1a1a1a", paddingTop: "36px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
              <span style={{ fontFamily: "'DM Serif Display', serif", fontSize: "18px", color: "#444" }}>Gopal Devmurari</span>
              <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "12px", color: "#333" }}>© 2026 · ECE @ Nirma University · 22BEC030</span>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Add <Analytics /> from @vercel/analytics/react when deploying */}
    </div>
  );
}