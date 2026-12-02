import Link from "next/link";
import "./creator.css";

export default function CreatorLayout({ children }: { children: React.ReactNode }) {
  return <div className="creator-site">
    <a className="creator-skip" href="#creator-main">Skip to content</a>
    <nav className="navigation" aria-label="Creator navigation"><Link className="wordmark" aria-label="Vivian Yang home" href="/">vy<span aria-hidden="true">✳</span></Link><div><Link href="/links">Links & codes ↗</Link><Link href="/partnerships">Work with Vivian ↗</Link><Link href="/">Vivian Builds ↗</Link></div></nav>
    {children}
    <footer className="creator-footer"><p>Vivibear Official · Vivian Yang</p><nav aria-label="Explore Vivian’s pages"><Link href="/links">Links & codes</Link><Link href="/partnerships">Partnerships</Link><Link href="/">Engineering & founder portfolio ↗</Link></nav><p className="creator-fine">Affiliate, ambassador, and referral relationships are disclosed beside the relevant links.</p></footer>
  </div>;
}
