import Link from "next/link";
import { BrainCircuit, BookOpen, Sparkles, Languages, Lightbulb, ShieldCheck } from "lucide-react";
import { getDb } from "@/lib/mongodb";

async function articles() {
  try { const db = await getDb(); return await db.collection("articles").find({published:true}).sort({createdAt:-1}).limit(3).toArray(); }
  catch { return []; }
}
export default async function Home() {
  const posts = await articles();
  const features = [
    [BrainCircuit,"مساعد NEXORA","اسأل، استكشف، واحصل على مساعدة ذكية في موضوعات متنوعة."],
    [BookOpen,"مكتبة المعرفة","مقالات وأدلة مبسطة تساعدك على التعلم واتخاذ قرارات أفضل."],
    [Sparkles,"أدوات الذكاء الاصطناعي","اكتب ولخّص وحسّن أفكارك باستخدام أدوات سهلة."],
    [Languages,"عربي وإنجليزي","تجربة متعددة اللغات مصممة لتناسب جمهورًا عالميًا."],
    [Lightbulb,"مساحة للتعلّم","شروحات عملية وأفكار قابلة للتطبيق."],
    [ShieldCheck,"محتوى مسؤول","نوضح حدود المعلومات ونشجع الرجوع للمصادر والمتخصصين."]
  ] as const;
  return <main className="container">
    <section className="hero">
      <div><div className="eyebrow">KNOWLEDGE · INTELLIGENCE · POSSIBILITY</div>
        <h1>اكتشف أكثر.<br/><span className="gradient">افهم أعمق.</span></h1>
        <p className="lead">NEXORA تجمع المعرفة المفيدة وأدوات الذكاء الاصطناعي في تجربة واحدة تساعدك على التعلم والإبداع وإنجاز المزيد.</p>
        <div className="heroBtns"><Link className="btn primary" href="/tools">جرّب أدوات AI <span>←</span></Link><Link className="btn" href="/articles">استكشف المقالات</Link></div>
      </div>
      <div className="orb"><span className="float f1">AI Assistant</span><span className="float f2">Knowledge Hub</span><span className="float f3">Learn · Create · Grow</span><div className="orbCore">N</div></div>
    </section>
    <section className="section"><div className="sectionHead"><div><div className="eyebrow">WHAT YOU CAN DO</div><h2>كل ما تحتاجه في مكان واحد</h2><p className="muted">منصة واحدة، إمكانيات متعددة.</p></div></div>
      <div className="grid">{features.map(([Icon,title,desc])=><div className="card" key={title}><div className="iconBox"><Icon size={22}/></div><h3>{title}</h3><p>{desc}</p></div>)}</div>
    </section>
    <section className="section"><div className="sectionHead"><div><div className="eyebrow">START EXPLORING</div><h2>ابدأ رحلتك مع NEXORA</h2></div><Link className="btn" href="/articles">كل المقالات ←</Link></div>
      <div className="grid">{posts.length ? posts.map((p:any)=><Link className="card" href={`/articles/${p.slug}`} key={p._id.toString()}><div className="tag">{p.category}</div><h3>{p.title}</h3><p>{p.excerpt}</p></Link>) : <div className="card"><div className="tag">COMING SOON</div><h3>محتوى جديد قيد الإعداد</h3><p>سيظهر هنا أحدث المحتوى بعد إعداد قاعدة البيانات.</p></div>}</div>
    </section>
  </main>;
}