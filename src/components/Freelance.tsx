import { freelance } from "../data/freelance";
import { Logo } from "./Logo";

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

/** "Apr 2018" or "2011" → sortable month index */
function parseStart(start: string): number {
  const parts = start.trim().split(/\s+/);
  const year = parseInt(parts[parts.length - 1], 10);
  if (!Number.isFinite(year)) return 0;
  if (parts.length === 2) {
    const mi = MONTHS.findIndex(
      (m) => m.toLowerCase() === parts[0].toLowerCase()
    );
    if (mi >= 0) return year * 12 + mi;
  }
  return year * 12;
}

export default function Freelance() {
  const roles = [...freelance].sort(
    (a, b) => parseStart(b.start) - parseStart(a.start)
  );

  return (
    <section id="freelance" className="section">
      <div className="container">
        <h2 className="section-title">Freelance</h2>
        <p className="section-sub">
          Independent work, run directly with clients
        </p>
        <div className="freelance-grid">
          {roles.map((role) => (
            <article key={role.company} className="freelance-card role-card">
              <div className="role-head">
                <h3>{role.title}</h3>
                <Logo name={role.logoName} to={role.url} />
                <span className="company">{role.company}</span>
              </div>
              <p className="role-meta">
                {role.start} – {role.end}
                {role.location && <> · {role.location}</>}
              </p>
              {role.tags && (
                <div className="badges">
                  {role.tags.map((tag, j) => (
                    <span key={tag} className={`badge${j % 2 ? " alt" : ""}`}>
                      {tag}
                    </span>
                  ))}
                </div>
              )}
              <ul>
                {role.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
