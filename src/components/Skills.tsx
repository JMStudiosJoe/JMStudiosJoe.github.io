import { skillCategories } from "../data/skills";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <h2 className="section-title">Skills</h2>
        <p className="section-sub">
          The full toolbox, grouped the way I actually use it.
        </p>
        <div className="skills-grid">
          {skillCategories.map((category) => (
            <div className="skill-card" key={category.name}>
              <h3>{category.name}</h3>
              <div className="chips">
                {category.items.map((item) => (
                  <span className="chip" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
