import { stats } from "../data/profile";

export default function StatsBar() {
  return (
    <div className="stats-bar">
      <div className="stats-grid">
        {stats.map((stat) => (
          <div className="stat" key={stat.label}>
            <div className="value">{stat.value}</div>
            <div className="label">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
