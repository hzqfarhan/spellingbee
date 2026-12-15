// The home page "/" is rewritten to /spelling-bee.html in next.config.ts.
// This page only shows if that rewrite is removed.
export default function Home() {
  return (
    <main style={{ padding: 24, fontFamily: "sans-serif" }}>
      <a href="/spelling-bee.html">Open the Spelling Bee game</a>
    </main>
  );
}
