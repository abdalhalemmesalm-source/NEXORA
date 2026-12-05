"use client";

import { useMemo, useState } from "react";

type Task = "write" | "summarize" | "ideas" | "translate";

type Tool = {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  task?: Task;
  available: boolean;
};

const tools: Tool[] = [
  {
    id: "write",
    name: "الكتابة الذكية",
    description: "اكتب مقالات ورسائل ومحتوى احترافي بالذكاء الاصطناعي",
    icon: "✍️",
    color: "purple",
    task: "write",
    available: true,
  },
  {
    id: "summarize",
    name: "تلخيص النصوص",
    description: "لخص النصوص الطويلة واستخرج أهم النقاط",
    icon: "📝",
    color: "blue",
    task: "summarize",
    available: true,
  },
  {
    id: "translate",
    name: "الترجمة الذكية",
    description: "ترجم النصوص بين اللغات بسهولة",
    icon: "🌐",
    color: "cyan",
    task: "translate",
    available: true,
  },
  {
    id: "ideas",
    name: "توليد الأفكار",
    description: "اكتشف أفكارًا جديدة لمشاريعك ومحتواك",
    icon: "💡",
    color: "orange",
    task: "ideas",
    available: true,
  },
  {
    id: "image",
    name: "توليد الصور",
    description: "حوّل أفكارك إلى صور إبداعية",
    icon: "🎨",
    color: "pink",
    available: false,
  },
  {
    id: "video",
    name: "توليد الفيديو",
    description: "أنشئ فيديوهات من وصفك",
    icon: "🎬",
    color: "red",
    available: false,
  },
  {
    id: "code",
    name: "مساعد البرمجة",
    description: "اكتب الأكواد واكتشف الأخطاء",
    icon: "💻",
    color: "green",
    available: false,
  },
  {
    id: "voice",
    name: "الأدوات الصوتية",
    description: "أدوات ذكية للتعامل مع الصوت",
    icon: "🎙️",
    color: "purple",
    available: false,
  },
  {
    id: "background",
    name: "إزالة الخلفية",
    description: "إزالة خلفيات الصور بسهولة",
    icon: "🖼️",
    color: "blue",
    available: false,
  },
  {
    id: "assistant",
    name: "المساعد الذكي",
    description: "مساعدك الشخصي لإنجاز المهام",
    icon: "🤖",
    color: "cyan",
    available: false,
  },
];

export function ToolClient() {
  const [selectedId, setSelectedId] = useState("write");
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const selected =
    tools.find((tool) => tool.id === selectedId) ?? tools[0];

  const filteredTools = useMemo(() => {
    const value = search.trim().toLowerCase();

    if (!value) return tools;

    return tools.filter((tool) =>
      tool.name.toLowerCase().includes(value)
    );
  }, [search]);

  function chooseTool(tool: Tool) {
    setSelectedId(tool.id);
    setPrompt("");
    setResult("");
    setError("");
  }

  async function runTool() {
    const task = selected.task;

    if (!task || !prompt.trim() || busy) return;

    setBusy(true);
    setError("");
    setResult("");

    try {
      const response = await fetch("/api/ai", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          provider: "gemini",
          task,
          prompt: prompt.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "تعذر تنفيذ الطلب.");
      }

      setResult(data.result || "لم يتم إرجاع نتيجة.");
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "حدث خطأ أثناء الاتصال.";

      setError(message);
    } finally {
      setBusy(false);
    }
  }

  async function copyResult() {
    if (!result) return;

    try {
      await navigator.clipboard.writeText(result);
    } catch {
      setError("تعذر نسخ النتيجة.");
    }
  }

  return (<div className="nexora-dashboard" dir="rtl">
      <style>{`
        .nexora-dashboard {
          display: grid;
          grid-template-columns: 245px minmax(0, 1fr);
          min-height: 900px;
          background: #090d19;
          color: #f4f5ff;
          border: 1px solid #252b45;
          border-radius: 22px;
          overflow: hidden;
          font-family: Arial, sans-serif;
        }

        .nexora-sidebar {
          background: #101528;
          border-left: 1px solid #252b45;
          padding: 25px 17px;
          display: flex;
          flex-direction: column;
          gap: 25px;
        }

        .nexora-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 8px;
        }

        .logo-symbol {
          width: 42px;
          height: 42px;
          display: grid;
          place-items: center;
          border-radius: 13px;
          background: linear-gradient(135deg, #963cff, #2869f5);
          font-size: 22px;
          font-weight: bold;
        }

        .logo-name {
          font-size: 22px;
          font-weight: 800;
          letter-spacing: 1px;
        }

        .logo-name span {
          color: #9c77ff;
        }

        .side-label {
          color: #7883a6;
          font-size: 11px;
          font-weight: bold;
          margin: 5px 10px;
        }

        .side-nav {
          display: flex;
          flex-direction: column;
          gap: 7px;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px;
          border-radius: 11px;
          border: 1px solid transparent;
          background: transparent;
          color: #aeb8d5;
          font-size: 13px;
          text-align: right;
          cursor: pointer;
          font-family: inherit;
        }

        .nav-item.active {
          color: white;
          background: linear-gradient(
            100deg,
            rgba(126, 65, 235, .23),
            rgba(47, 91, 223, .15)
          );
          border-color: #493a83;
        }

        .nav-icon {
          font-size: 17px;
        }

        .pro-card {
          margin-top: auto;
          padding: 17px;
          border: 1px solid #44366e;
          border-radius: 15px;
          background: linear-gradient(
            145deg,
            #272044,
            #171b36
          );
        }

        .pro-card strong {
          display: block;
          margin-bottom: 8px;
        }

        .pro-card p {
          color: #aeb6d1;
          font-size: 12px;
          line-height: 1.7;
        }

        .connection {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #9da9c9;
          font-size: 12px;
          padding: 5px;
        }

        .connection-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #42d69a;
          box-shadow: 0 0 10px #42d69a;
        }

        .dashboard-main {
          min-width: 0;
          padding: 30px;
        }

        .topbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          margin-bottom: 25px;
        }

        .topbar small {
          color: #8490b1;
        }

        .profile-card {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #cbd2e8;
          font-size: 13px;
        }

        .avatar {
          width: 38px;
          height: 38px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: linear-gradient(135deg, #883cf1, #3274ed);
        }

        .hero-banner {
          position: relative;
          overflow: hidden;min-height: 205px;
          padding: 30px;
          border-radius: 19px;
          border: 1px solid #403b75;
          background:
            radial-gradient(
              circle at 80% 20%,
              rgba(105, 62, 215, .34),
              transparent 40%
            ),
            linear-gradient(110deg, #191b3d, #121c38);
          display: flex;
          align-items: center;
        }

        .hero-content {
          position: relative;
          z-index: 2;
          max-width: 520px;
        }

        .eyebrow {
          color: #a88aff;
          font-size: 12px;
          font-weight: bold;
          letter-spacing: 2px;
        }

        .hero-banner h1 {
          font-size: clamp(25px, 3vw, 37px);
          margin: 13px 0;
          line-height: 1.4;
        }

        .hero-banner p {
          color: #b8c1dd;
          font-size: 14px;
          line-height: 1.8;
          margin: 0;
        }

        .hero-art {
          position: absolute;
          left: 8%;
          top: 50%;
          transform: translateY(-50%);
          width: 150px;
          height: 150px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          font-size: 75px;
          background: radial-gradient(
            circle,
            rgba(135, 83, 255, .28),
            rgba(46, 83, 211, .06),
            transparent
          );
          filter: drop-shadow(0 0 30px rgba(126, 76, 255, .4));
        }

        .section-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          margin: 30px 0 17px;
        }

        .section-heading h2 {
          font-size: 19px;
          margin: 0;
        }

        .section-heading span {
          color: #8f9bbb;
          font-size: 12px;
        }

        .search-box {
          width: 210px;
          max-width: 100%;
          padding: 10px 13px;
          border-radius: 10px;
          border: 1px solid #303957;
          background: #12182a;
          color: white;
          outline: none;
          font-family: inherit;
        }

        .search-box:focus {
          border-color: #8a5af3;
        }

        .tools-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 13px;
        }

        .tool-card {
          min-width: 0;
          min-height: 160px;
          padding: 17px;
          border: 1px solid #29324e;
          border-radius: 15px;
          background: #12182a;
          color: white;
          text-align: right;
          cursor: pointer;
          transition: .2s ease;
          font-family: inherit;
        }

        .tool-card:hover {
          transform: translateY(-3px);
          border-color: #7954d5;
          background: #191f37;
        }

        .tool-card.selected {
          border-color: #8d62f0;
          background: linear-gradient(
            145deg,
            #211b43,
            #151c35
          );
          box-shadow: 0 0 20px rgba(116, 70, 223, .12);
        }

        .tool-card:disabled {
          opacity: .65;
        }

        .tool-icon {
          width: 43px;
          height: 43px;
          display: grid;
          place-items: center;
          border-radius: 12px;
          font-size: 22px;
          margin-bottom: 14px;
        }

        .purple { background: #39275e; }
        .blue { background: #203e70; }
        .cyan { background: #174d58; }
        .orange { background: #624321; }
        .pink { background: #5b2c57; }
        .red { background: #5a2b3b; }
        .green { background: #24503c; }

        .tool-card strong {
          display: block;
          font-size: 13px;
          margin-bottom: 8px;
        }

        .tool-card p {
          margin: 0;
          color: #9eabc9;
          font-size: 11px;
          line-height: 1.7;
        }

        .tool-status {
          display: inline-block;
          margin-top: 10px;
          color: #a98aff;
          font-size: 10px;
        }.bottom-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr) 230px;
          gap: 17px;
          margin-top: 25px;
        }

        .workspace-card {
          min-width: 0;
          padding: 25px;
          border: 1px solid #34385c;
          border-radius: 18px;
          background: #151a2d;
        }

        .tool-big-icon {
          display: grid;
          place-items: center;
          width: 60px;
          height: 60px;
          border-radius: 16px;
          font-size: 30px;
          margin-bottom: 15px;
        }

        .workspace-card h2 {
          font-size: 22px;
          margin: 0 0 10px;
        }

        .workspace-card > p {
          color: #aeb6d1;
          font-size: 13px;
          line-height: 1.8;
        }

        .workspace-card textarea {
          width: 100%;
          min-height: 145px;
          box-sizing: border-box;
          margin-top: 15px;
          padding: 15px;
          border: 1px solid #414968;
          border-radius: 12px;
          outline: none;
          background: #0d1222;
          color: white;
          font: inherit;
          line-height: 1.8;
          resize: vertical;
        }

        .workspace-card textarea:focus {
          border-color: #8b60ee;
        }

        .run-button {
          width: 100%;
          margin-top: 13px;
          padding: 14px;
          border: 0;
          border-radius: 12px;
          background: linear-gradient(100deg, #8039ef, #315ce8);
          color: white;
          font: inherit;
          font-weight: bold;
          cursor: pointer;
        }

        .run-button:disabled {
          opacity: .5;
          cursor: not-allowed;
        }

        .result-box,
        .coming-box {
          margin-top: 18px;
          padding: 18px;
          border-radius: 12px;
          background: #0d1222;
          border: 1px solid #343a59;
        }

        .result-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
        }

        .result-heading button {
          background: #34305e;
          color: white;
          border: 0;
          border-radius: 8px;
          padding: 7px 12px;
          cursor: pointer;
        }

        .result-box p {
          white-space: pre-wrap;
          line-height: 1.9;
          overflow-wrap: anywhere;
          color: #dce2f7;
          font-size: 13px;
        }

        .error-box {
          margin-top: 12px;
          color: #ff9999;
          font-size: 13px;
        }

        .coming-box {
          text-align: center;
          padding: 35px 15px;
        }

        .coming-box span {
          font-size: 40px;
        }

        .coming-box p {
          color: #aeb6d1;
          line-height: 1.8;
        }

        .stats-card {
          padding: 20px;
          border: 1px solid #29324e;
          border-radius: 16px;
          background: #12182a;
        }

        .stats-card h3 {
          font-size: 14px;
          margin: 0 0 18px;
        }

        .stat-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
          padding: 13px 0;
          border-bottom: 1px solid #29324e;
          font-size: 12px;
          color: #aeb6d1;
        }

        .stat-item:last-child {
          border-bottom: 0;
        }

        .stat-item strong {
          color: white;
          font-size: 15px;
        }

        .empty-search {
          grid-column: 1 / -1;
          text-align: center;
          color: #aeb6d1;
          padding: 25px;
        }

        @media (max-width: 1050px) {
          .tools-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }

          .bottom-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        @media (max-width: 700px) {
          .nexora-dashboard {
            display: block;
            min-height: 100vh;
          }.nexora-sidebar {
            padding: 12px;
            gap: 12px;
            border-left: 0;
            border-bottom: 1px solid #252b45;
          }

          .side-nav {
            flex-direction: row;
            overflow-x: auto;
          }

          .nav-item {
            white-space: nowrap;
            font-size: 11px;
          }

          .pro-card,
          .connection,
          .profile-card {
            display: none;
          }

          .dashboard-main {
            padding: 14px;
          }

          .hero-banner {
            min-height: 220px;
            padding: 18px;
          }

          .hero-art {
            opacity: .2;
            left: 5%;
          }

          .tools-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 9px;
          }

          .tool-card {
            min-height: 150px;
            padding: 12px;
          }

          .bottom-grid {
            grid-template-columns: 1fr;
          }

          .workspace-card {
            padding: 17px;
          }

          .section-heading {
            flex-wrap: wrap;
          }

          .search-box {
            width: 100%;
          }
        }
      `}</style>

      <aside className="nexora-sidebar">
        <div className="nexora-logo">
          <div className="logo-symbol">N</div>
          <div className="logo-name">
            NEX<span>ORA</span>
          </div>
        </div>

        <div>
          <div className="side-label">القائمة الرئيسية</div>

          <nav className="side-nav">
            <button className="nav-item active" type="button">
              <span className="nav-icon">⌂</span>
              الرئيسية
            </button>

            <button
              className="nav-item"
              type="button"
              onClick={() =>
                document
                  .getElementById("tools-section")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              <span className="nav-icon">✧</span>
              جميع الأدوات
            </button>

            <button
              className="nav-item"
              type="button"
              onClick={() =>
                document
                  .getElementById("workspace")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              <span className="nav-icon">▣</span>
              مساحة العمل
            </button>
          </nav>
        </div>

        <div>
          <div className="side-label">حسابك</div>

          <nav className="side-nav">
            <button className="nav-item" type="button">
              <span className="nav-icon">⚙</span>
              الإعدادات
            </button>

            <button className="nav-item" type="button">
              <span className="nav-icon">❔</span>
              المساعدة
            </button>
          </nav>
        </div>

        <div className="pro-card">
          <strong>✨ NEXORA PRO</strong>
          <p>
            استمتع بتجربة أكثر ذكاءً مع مجموعة أدوات NEXORA.
          </p>
        </div>

        <div className="connection">
          <span className="connection-dot" />
          Gemini AI متصل
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="topbar">
          <div>
            <small>NEXORA AI LAB</small>
            <div style={{ marginTop: 6, fontWeight: "bold" }}>
              لوحة التحكم
            </div>
          </div>

          <div className="profile-card">
            <div className="avatar">👤</div>
            <span>مرحبًا بك في NEXORA</span>
          </div>
        </header>

        <section className="hero-banner">
          <div className="hero-content">
            <div className="eyebrow">YOUR AI WORKSPACE</div>

            <h1>
              أطلق إبداعك مع
              <br />
              NEXORA AI
            </h1><p>
              كل أدوات الذكاء الاصطناعي التي تحتاجها في مكان واحد.
              ابدأ فكرتك وحوّلها إلى إنجاز.
            </p>
          </div>

          <div className="hero-art">✦</div>
        </section>

        <section id="tools-section">
          <div className="section-heading">
            <div>
              <h2>اكتشف أدواتك الذكية</h2>
              <span>اختر الأداة التي تساعدك في إنجاز مهمتك</span>
            </div>

            <input
              className="search-box"
              type="text"
              placeholder="ابحث عن أداة..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <div className="tools-grid">
            {filteredTools.map((tool) => (
              <button
                key={tool.id}
                type="button"
                className={
                  "tool-card" +
                  (selectedId === tool.id ? " selected" : "")
                }
                onClick={() => chooseTool(tool)}
              >
                <div className={"tool-icon " + tool.color}>
                  {tool.icon}
                </div>

                <strong>{tool.name}</strong>

                <p>{tool.description}</p>

                <span className="tool-status">
                  {tool.available ? "● متاحة الآن" : "◷ قريبًا"}
                </span>
              </button>
            ))}

            {filteredTools.length === 0 && (
              <div className="empty-search">
                لم يتم العثور على أدوات مطابقة.
              </div>
            )}
          </div>
        </section>

        <section className="bottom-grid" id="workspace">
          <div className="workspace-card">
            <div className={"tool-big-icon " + selected.color}>
              {selected.icon}
            </div>

            <h2>{selected.name}</h2>
            <p>{selected.description}</p>

            {selected.available ? (
              <>
                <textarea
                  value={prompt}
                  onChange={(event) => setPrompt(event.target.value)}
                  placeholder="اكتب ما تريد تنفيذه هنا..."
                  disabled={busy}
                />

                <button
                  className="run-button"
                  type="button"
                  onClick={runTool}
                  disabled={busy || !prompt.trim()}
                >
                  {busy ? "جاري التنفيذ..." : "✦ تنفيذ باستخدام Gemini"}
                </button>

                {error && (
                  <div className="error-box">{error}</div>
                )}

                {result && (
                  <div className="result-box">
                    <div className="result-heading">
                      <strong>النتيجة</strong>

                      <button
                        type="button"
                        onClick={copyResult}
                      >
                        نسخ النتيجة
                      </button>
                    </div>

                    <p>{result}</p>
                  </div>
                )}
              </>
            ) : (
              <div className="coming-box">
                <span>{selected.icon}</span>
                <h3>هذه الأداة قادمة قريبًا</h3>
                <p>
                  نعمل على تجهيز هذه الأداة لتكون جزءًا من
                  تجربة NEXORA.
                </p>
              </div>
            )}
          </div>

          <aside className="stats-card">
            <h3>نظرة عامة</h3>

            <div className="stat-item">
              <span>إجمالي الأدوات</span>
              <strong>10</strong>
            </div>

            <div className="stat-item">
              <span>الأدوات المتاحة</span>
              <strong>4</strong>
            </div>

            <div className="stat-item">
              <span>الأدوات القادمة</span>
              <strong>6</strong>
            </div>

            <div className="stat-item">
              <span>محرك الذكاء الاصطناعي</span>
              <strong>Gemini</strong>
            </div>
          </aside>
        </section>
      </main>
    </div>
  );
}