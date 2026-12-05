import { ToolClient } from "./tool-client";

export default function ToolsPage() {
  return (
    <main className="container page">
      <div className="eyebrow">NEXORA AI LAB</div>

      <h1>أدوات ذكية، نتائج أسرع.</h1>

      <p className="lead">
        استخدم أدوات NEXORA لمساعدتك في الكتابة والتلخيص وتوليد الأفكار.
      </p>

      <ToolClient />

      <section className="developer-card" dir="ltr">
        <p>DEVELOPED BY</p>
        <h2>Eng/Abdelhalem Messalm</h2>
        <a
          href="https://wa.me/201550733327"
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp: +20 155 073 33327
        </a>
      </section>
    </main>
  );
}