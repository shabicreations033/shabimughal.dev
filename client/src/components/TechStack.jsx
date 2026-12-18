import Reveal from './Reveal';
import profile from '../data/profile';

const GROUPS = [
  { label: 'Frontend', items: profile.skills.frontend },
  { label: 'Backend', items: profile.skills.backend },
  { label: 'Database', items: profile.skills.database },
  { label: 'Firebase', items: profile.skills.firebase },
  { label: 'APIs & Services', items: profile.skills.apis },
  { label: 'Mobile', items: profile.skills.mobile },
  { label: 'Tools', items: profile.skills.tools },
];

export default function TechStack() {
  return (
    <div className="stack">
      {GROUPS.map((g, i) => (
        <Reveal as="div" className="stack-row" key={g.label}>
          <h3 className="stack-label">
            <span>{String(i + 1).padStart(2, '0')}</span>
            {g.label}
          </h3>
          <ul className="stack-items">
            {g.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <span className="stack-count">{g.items.length}</span>
        </Reveal>
      ))}
    </div>
  );
}
