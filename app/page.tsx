import Link from "next/link";

const principles = [
  ["Sovereignty", "Each member DAO governs its mission, membership, treasury, and internal rules."],
  ["Subsidiarity", "Decisions stay local unless cross-DAO coordination is demonstrably needed."],
  ["Consent & Exit", "Participation is voluntary, reversible, and never exclusive."],
  ["Resilience", "No member, key, platform, treasury, or service should become a single point of failure."],
];

export default function Home() {
  return (
    <main>
      <header className="nav-shell">
        <Link className="brand" href="/" aria-label="ACOMUnity home">
          <span className="brand-mark" aria-hidden="true">A</span>
          <span>ACOMUnity</span>
        </Link>
        <nav aria-label="Main navigation">
          <Link href="#system">System</Link>
          <Link href="#principles">Principles</Link>
          <Link href="#participate">Participate</Link>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-grid">
          <div>
            <p className="eyebrow">A Master DAO of sovereign DAOs</p>
            <h1>Coordination without capture.</h1>
            <p className="lede">
              ACOMUnity is an experimental federation for DAOs that choose to coordinate
              while retaining control of their own communities, treasuries, and futures.
            </p>
            <div className="actions">
              <Link className="button primary" href="#participate">Explore participation</Link>
              <a className="button secondary" href="https://github.com/ACOMUnityDAO/MetaDAO" rel="noreferrer">Read the governance</a>
            </div>
          </div>
          <div className="network" id="system" aria-label="ACOMUnity system diagram">
            <div className="orbit orbit-outer"><span>Member DAO</span><span>Member DAO</span><span>Member DAO</span></div>
            <div className="orbit orbit-inner"><span>Working group</span><span>Shared service</span></div>
            <div className="core">ACOMUnity<br/><small>coordination commons</small></div>
          </div>
        </div>
      </section>

      <section className="notice" aria-label="Draft status">
        <strong>Draft by design.</strong>
        <span>No constitution, treasury, token vote, or production network authority is active.</span>
      </section>

      <section className="principles" id="principles">
        <p className="eyebrow">Constitutional commitments</p>
        <h2>Designed to remain open, even under pressure.</h2>
        <div className="principle-grid">
          {principles.map(([title, text]) => (
            <article key={title}><span className="index">{title.slice(0, 1)}</span><h3>{title}</h3><p>{text}</p></article>
          ))}
        </div>
      </section>

      <section className="participate" id="participate">
        <div><p className="eyebrow">Begin with legitimacy</p><h2>Build the federation before building the machinery.</h2></div>
        <div className="steps">
          <article><b>01</b><h3>Adopt internally</h3><p>Each member DAO records its own decision and delegated scope.</p></article>
          <article><b>02</b><h3>Test reversibly</h3><p>Run low-risk proposals with explicit evidence and appeal paths.</p></article>
          <article><b>03</b><h3>Review independently</h3><p>Pass technical, security, privacy, custody, and exit checks.</p></article>
        </div>
      </section>

      <footer>
        <div className="brand"><span className="brand-mark" aria-hidden="true">A</span><span>ACOMUnity</span></div>
        <p>Open-source. Sovereign by design.</p>
        <a href="https://github.com/ACOMUnityDAO">GitHub organization</a>
      </footer>
    </main>
  );
}
