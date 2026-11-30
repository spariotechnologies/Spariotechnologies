import { projectExamples } from '../projectsData.js';
import { ArrowIcon, ContactBand, PageHero, RouteLink, SectionHeading } from '../components/PageElements.jsx';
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
  const featuredProject = projectExamples[0];

  return <article className="route-page projects-page">
    <PageHero
      kicker="Project examples · Software and digital services"
      before="Practical ideas,"
      accent="clearly scoped."
      description="Explore representative software and digital-solution scopes. Each engagement is defined around an organization’s requirements, systems and operating context."
      image={featuredProject.image}
      imageAlt={featuredProject.imageAlt}
      imageLabel="Software platforms · Business systems · Digital services"
      imageClass="projects-hero-image"
    />

    <section className="page-section container project-listing-section">
      <div className="section-intro-row"><SectionHeading eyebrow="Illustrative project scopes" title="Examples of systems" accent="we can plan and build." description="These examples explain common requirements, features and service areas. They are illustrative scopes, not claims of completed client engagements." /></div>
      <div className="project-grid" data-stagger-group>
        {projectExamples.map((project) => <ProjectCard project={project} key={project.slug} />)}
      </div>
    </section>
    <ContactBand eyebrow="Have a project requirement?" title="Let’s shape the" accent="right solution scope." />
  </article>;
}

export { ProjectCard };
