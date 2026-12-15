import { useState, type ReactNode } from "react";

export interface TabDef {
  id: string;
  label: string;
  count?: number;
  content: ReactNode;
}

export default function Tabs({ tabs, defaultId }: { tabs: TabDef[]; defaultId?: string }) {
  const [active, setActive] = useState(defaultId ?? tabs[0]?.id);

  const current = tabs.find((t) => t.id === active) ?? tabs[0];

  return (
    <div>
      <div className="tabs" role="tablist" aria-label="Experience">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={t.id === current.id}
            className={`tab${t.id === current.id ? " active" : ""}`}
            onClick={() => setActive(t.id)}
          >
            {t.label}
            {t.count !== undefined && <span className="tab-count">{t.count}</span>}
          </button>
        ))}
      </div>
      <div role="tabpanel">{current.content}</div>
    </div>
  );
}
