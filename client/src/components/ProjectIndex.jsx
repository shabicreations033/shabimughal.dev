import { Link } from 'react-router-dom';
import Reveal from './Reveal';
import { allProjects as projects } from '../data/portfolioData';
import { coverThumb } from '../data/covers';

// The numbered project list on the Projects page. Each row shows the type, main stack and year.
// On devices with a mouse, hovering or focusing a row opens it to show the cover, a short description,
// the technologies and a link. Touch devices keep the compact rows (the whole row is a link).
export default function ProjectIndex() {
  return (
    <Reveal as="div" className="pl stagger">
      {projects.map((p, i) => {
        const cover = coverThumb(p);
        return (
          <Link key={p.slug} to={`/projects/${p.slug}`} className="pl-row">
            <span className="pl-no">{String(i + 1).padStart(2, '0')}</span>
            <span className="pl-title">{p.title}</span>
            <span className="pl-col">
              <small>Type</small>
              {p.category.slice(0, 2).join(' · ')}
            </span>
            <span className="pl-col">
              <small>Stack</small>
              {p.technologies.slice(0, 3).join(', ')}
            </span>
            <span className="pl-year">{p.year}</span>

            <span className="pl-more" aria-hidden="true">
              <span className="pl-more-in">
                {cover && <img src={cover} alt="" loading="lazy" decoding="async" className="pl-cover" />}
                <span className="pl-detail">
                  <span className="pl-desc">{p.shortDescription}</span>
                  <span className="pl-chips">
                    {p.technologies.slice(0, 6).map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </span>
                  <span className="pl-go">View project →</span>
                </span>
              </span>
            </span>
          </Link>
        );
      })}
    </Reveal>
  );
}
