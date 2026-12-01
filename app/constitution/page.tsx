export default function ConstitutionPage() {
  return (
    <main className="content-page">
      <a className="back" href="/">← ACOMUnity</a>
      <p className="eyebrow">Draft constitution</p>
      <h1>Sovereignty is the foundation.</h1>
      <p className="intro">The following commitments describe the intended federation. They are not enacted solely by this repository or website.</p>
      <section className="document-grid">
        {[["01","Sovereignty","Each member DAO controls its mission, membership, treasury, identity, and internal rules."],["02","Delegation","The federation receives only the authority expressly recorded by affected participants."],["03","Subsidiarity","Decisions remain local unless coordination across DAOs is demonstrably necessary."],["04","Consent and exit","Participation is voluntary, revocable, non-exclusive, and forkable."],["05","Accountability","Mandates are scoped, time-limited, reviewable, reversible, and receivable."],["06","Resilience","Governance continues when a member, key, platform, repository, or service fails."]].map(([n,t,d]) => <article key={n}><span>{n}</span><h2>{t}</h2><p>{d}</p></article>)}
      </section>
    </main>
  );
}
