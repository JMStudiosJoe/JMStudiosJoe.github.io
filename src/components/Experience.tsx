import { experience, type Role } from "../data/experience";
import Tabs, { type TabDef } from "./Tabs";

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

/** "Oct 2019" or "2011" → sortable month index */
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

function RoleList({ roles }: { roles: Role[] }) {
  return (
    <div className="timeline">
      {roles.map((role, i) => (
        <div key={i} className={`role${role.current ? " current" : ""}`}>
          <article className="role-card">
            <div className="role-head">
              <h3>{role.title}</h3>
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
        </div>
      ))}
    </div>
  );
}

export default function Experience() {
  const byStartDesc = (a: Role, b: Role) =>
    parseStart(b.start) - parseStart(a.start);

  const technical = experience.filter(
    (r) => r.jobType === "technical"
  ).sort(byStartDesc);
  const nonTechnical = experience.filter(
    (r) => r.jobType === "non-technical"
  ).sort(byStartDesc);

  const tabs: TabDef[] = [
    {
      id: "technical",
      label: "Technical",
      count: technical.length,
      content: <RoleList roles={technical} />,
    },
    {
      id: "non-technical",
      label: "Non-technical",
      count: nonTechnical.length,
      content: <RoleList roles={nonTechnical} />,
    },
  ];

  return (
    <section id="experience" className="section">
      <div className="container">
        <h2 className="section-title">Experience</h2>
        <p className="section-sub">
          Twelve roles across software, AI, operations, and the trades — a full
          professional arc
        </p>
        <Tabs tabs={tabs} defaultId="technical" />
      </div>
    </section>
  );
}
