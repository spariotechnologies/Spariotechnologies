import { projectExamples } from '../projectsData.js';
import { ArrowIcon, ContactBand, Eyebrow, PageHeading, RouteLink, SectionHeading } from '../components/PageElements.jsx';
import './projects.css';

function ProjectCard({ project }) {
  return <article className="project-card" data-stagger-item data-hover-card>
    <RouteLink to={`/projects/${project.slug}`} className="project-card-link" aria-label={`View illustrative scope: ${project.title}`}>
      <figure className="project-card-image" data-image-reveal>
        <img src={project.image} alt={project.imageAlt} loading="lazy" />
        <span className="project-image-arrow"><ArrowIcon diagonal /></span>
      </figure>
      <div className="project-card-copy">
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <div className="project-feature-preview">{project.features.slice(0, 3).map((feature) => <span key={feature}>{feature}</span>)}</div>
      </div>
    </RouteLink>
  </article>;
}

export default function ProjectsPage() {
  return <article className="route-page projects-page">
   

    <section className="page-section container project-listing-section">
      <div className="section-intro-row"><SectionHeading eyebrow="Solution portfolio" title="Examples of what" accent="we can scope and build." description="These examples show the types of systems, integrations and workflows Spario Technologies can discuss with organizations." /></div>
      <div className="project-grid" data-stagger-group>
        {projectExamples.map((project) => <ProjectCard project={project} key={project.slug} />)}
      </div>
    </section>
    <ContactBand eyebrow="Have a project requirement?" title="Let’s shape the" accent="right solution scope." />
  </article>;
}

export { ProjectCard };
