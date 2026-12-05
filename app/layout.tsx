import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "NEXORA — Knowledge. Intelligence. Possibility.",
  description: "Explore useful knowledge and AI tools in one intelligent platform."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="ar" dir="rtl"><body>
    <header className="container nav">
      <Link className="brand" href="/">NEX<span>O</span>RA</Link>
      <nav className="links"><Link href="/articles">المقالات</Link><Link href="/tools">أدوات AI</Link><Link href="/learn">تعلّم</Link><Link href="/about">عن NEXORA</Link></nav>
      <div className="actions"><Link className="btn" href="/login">دخول</Link><Link className="btn primary" href="/register">ابدأ مجانًا</Link></div>
    </header>
    {children}
    <footer className="footer"><div className="container footerInner"><div><div className="brand">NEX<span>O</span>RA</div><p>المعرفة والذكاء في مكان واحد.</p></div><div>© {new Date().getFullYear()} NEXORA. جميع الحقوق محفوظة.</div></div></footer>
  </body></html>;
}