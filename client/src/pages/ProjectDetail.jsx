import { Link, useParams } from 'react-router-dom';
import { getProjectBySlug, getNeighbors } from '../data/portfolioData';
import Seo from '../components/Seo';
import { pageGraph, projectNode } from '../lib/schema';
import Reveal from '../components/Reveal';
import Mask from '../components/Mask';
import { coverFor, coverOg, coverSources } from '../data/covers';
import metaDescriptions from '../data/metaDescriptions';
import { galleryFor } from '../data/gallery';
import ProjectGallery from '../components/ProjectGallery';

// Long case-study text reads better in short paragraphs: group sentences two at a time.
function paragraphs(text, per = 2) {
  if (!text) return [];
  const sentences = text.trim().split(/(?<=[.!?])\s+(?=[A-Z“"])/);
  const out = [];
  for (let i = 0; i < sentences.length; i += per) out.push(sentences.slice(i, i + per).join(' '));
  return out;
}

// One numbered section of the case study: a sticky label on the left, the content on the right.
function Section({ n, label, children }) {
  return (
    <Reveal as="section" className="wrap pd-section-wrap">
      <div className="pd-section">
        <p className="pd-section-label">
          <span>{n}</span>
          {label}
        </p>
        <div className="pd-section-body">{children}</div>
      </div>
    </Reveal>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  const neighbors = getNeighbors(slug);

  if (!project)
    return (
      <div className="wrap state-msg">
        <Seo title="Project not found | Shabi Mughal" description="This project does not exist." noindex />
        <h1 style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>Couldn't find that project.</h1>
        <Link to="/projects" className="intro-cta" style={{ marginTop: '16px', display: 'inline-flex' }}>
          ← Back to all projects
        </Link>
      </div>
    );

  const isGit = /github\.com/i.test(project.liveLink || '');

  return (
    <>
      <Seo
        title={`${project.title} | Shabi Mughal`}
        description={metaDescriptions[project.slug] || project.shortDescription}
        image={coverOg(project)}
        type="article"
        jsonLd={pageGraph(
          [{ name: 'Home', path: '/' }, { name: 'Projects', path: '/projects' }, { name: project.title, path: `/projects/${project.slug}` }],
          projectNode(project)
        )}
      />
      <section className="wrap pd-hero">
        <Reveal as="p" className="eyebrow-plain">
          Case study
        </Reveal>
        <Reveal as="h1" className="pd-title pd-title--lead">
          <Mask>{project.title}</Mask>
        </Reveal>
        {project.shortDescription && (
          <Reveal as="p" className="pd-lead">
            {project.shortDescription}
          </Reveal>
        )}
        <Reveal as="dl" className="pd-meta">
          <div>
            <dt>Client</dt>
            <dd>{project.client || 'Not listed'}</dd>
          </div>
          <div>
            <dt>Category</dt>
            <dd>{project.category.join(', ')}</dd>
          </div>
          <div>
            <dt>Year</dt>
            <dd>{project.year || 'Not listed'}</dd>
          </div>
          <div>
            <dt>{isGit ? 'Source code' : 'Live link'}</dt>
            <dd>
              {project.liveLink ? (
                <a href={project.liveLink} target="_blank" rel="noreferrer">
                  {isGit ? 'GitHub ↗' : 'View ↗'}
                </a>
              ) : (
                'Not listed'
              )}
            </dd>
          </div>
        </Reveal>
      </section>

      <section className="wrap" style={{ paddingTop: 0 }}>
        <Reveal as="div" className="pd-cover reveal-clip">
          {coverFor(project) ? (
            <picture>
              {coverSources(project) && <source type="image/avif" srcSet={coverSources(project).avif} sizes="(max-width: 1440px) 100vw, 1440px" />}
              <img
                className="pd-cover-img"
                src={coverFor(project)}
                srcSet={coverSources(project) ? coverSources(project).webp : undefined}
                sizes="(max-width: 1440px) 100vw, 1440px"
                width="1600"
                height="900"
                alt={`${project.title} cover illustration`}
                loading="eager"
                fetchpriority="high"
              />
            </picture>
          ) : (
            <div className="grayscale-fill" />
          )}
        </Reveal>
      </section>

      <Section n="01" label="Overview">
        {paragraphs(project.overview).map((t) => (
          <p key={t}>{t}</p>
        ))}
      </Section>

      {(project.problem || project.solution) && (
        <section className="wrap pd-ps-section" style={{ paddingTop: 0 }}>
          <Reveal as="div" className="pd-ps stagger">
            {project.problem && (
              <div className="pd-ps-card">
                <span className="pd-ps-label">The problem</span>
                <h3>What needed solving</h3>
                <p>{project.problem}</p>
              </div>
            )}
            {project.solution && (
              <div className="pd-ps-card">
                <span className="pd-ps-label">The solution</span>
                <h3>How it was solved</h3>
                <p>{project.solution}</p>
              </div>
            )}
          </Reveal>
        </section>
      )}

      <Section n="02" label="Approach">
        {paragraphs(project.approach).map((t) => (
          <p key={t}>{t}</p>
        ))}
      </Section>

      <Section n="03" label="Technologies">
        <div className="pd-tech">
          {project.technologies.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <p className="pd-note">{project.technologies.length} tools, libraries and services</p>
      </Section>

      <Section n="04" label="Outcome">
        {paragraphs(project.outcome).map((t) => (
          <p key={t}>{t}</p>
        ))}
      </Section>

      {galleryFor(project) && <ProjectGallery gallery={galleryFor(project)} projectTitle={project.title} />}

      {project.liveLink && (
        <Reveal as="section" className="wrap pd-section-wrap">
          <div className="pd-source">
            <div>
              <span className="pd-source-label">{isGit ? 'Source code' : 'Live project'}</span>
              <p>{isGit ? 'Browse the code for this project on GitHub.' : 'Open the live project in a new tab.'}</p>
            </div>
            <a className="cta-btn" href={project.liveLink} target="_blank" rel="noreferrer">
              {isGit ? 'View on GitHub ↗' : 'Visit project ↗'}
            </a>
          </div>
        </Reveal>
      )}

      <section className="wrap">
        <div className="pd-nav">
          {neighbors.prev && (
            <Link to={`/projects/${neighbors.prev.slug}`}>
              <span className="dir">Previous</span>
              <span className="title">← {neighbors.prev.title}</span>
            </Link>
          )}
          {neighbors.next && (
            <Link to={`/projects/${neighbors.next.slug}`} className="next">
              <span className="dir">Next</span>
              <span className="title">{neighbors.next.title} →</span>
            </Link>
          )}
        </div>
      </section>

      <Reveal as="section" className="cta-band wrap">
        <h2>
          <Mask>
            Interested in
            <br />
            working together?
          </Mask>
        </h2>
        <Link to="/contact" className="cta-btn">
          Let's talk →
        </Link>
      </Reveal>
    </>
  );
}
