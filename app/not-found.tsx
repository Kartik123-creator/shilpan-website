import Link from "next/link";

export const metadata = { title: "Page not found | Shilpan Wire & Cable", robots: { index: false } };

export default function NotFound() {
  return (
    <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: "#0e1a3a", color: "#fff", textAlign: "center", padding: 24 }}>
      <div>
        <img src="/logo-mark.svg" alt="Shilpan logo" width={110} height={92} style={{ margin: "0 auto 20px" }} />
        <h1 style={{ color: "#fff", fontFamily: "Libre Baskerville, serif", fontSize: 34, marginBottom: 10 }}>This page isn&apos;t here</h1>
        <p style={{ opacity: 0.75, marginBottom: 26 }}>Our full range of copper winding wires is on the home page.</p>
        <Link href="/" className="btn btn-gold"><span>Go to Shilpan Wire &amp; Cable</span></Link>
      </div>
    </main>
  );
}
