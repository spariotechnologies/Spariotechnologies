import leadEngineerImage from '../images/lead Engineer.jpg';
import socialMediaManagerImage from '../images/social media manager.png';
import { deliveryDisciplines } from '../siteData.js';
import { ContactBand, Eyebrow, PageHero, SectionHeading } from '../components/PageElements.jsx';

const leadEngineerProfile = {
  name: 'Saviour Paul',
  role: 'Lead Engineer',
  bio: 'Provides technical leadership for the design and delivery of software systems, translating organizational requirements into maintainable applications and integrations.',
  expertise: [
    'System architecture',
    'Software development',
    'Technical leadership',
    'Integration engineering',
  ],
  image: leadEngineerImage,
  imageAlt: 'Lead Engineer profile portrait supplied by Spario Technologies',
  socialLinks: [],
};

const socialMediaManagerProfile = {
  name: 'Longjohn Blessing',
  role: 'Social Media Manager',
  bio: 'Responsible for managing and creating content for social media platforms to engage with the audience and promote the company brand.',
  expertise: [
    'Social media strategy',
    'Content creation',
    'Community management',
    'Analytics and reporting',
  ],
  image: socialMediaManagerImage,
  imageAlt: 'Social Media Manager profile portrait supplied by Spario Technologies',
  socialLinks: [],
};

export default function TeamPage() {
  return <article className="route-page team-page">
   <section className="page-section container team-profile-section">
      <div className="section-intro-row">
      </div>
      <article className="team-profile-card" data-stagger-item data-hover-card>
        <figure className="team-profile-image" data-image-reveal>
          <img src={leadEngineerProfile.image} alt={leadEngineerProfile.imageAlt} />

        </figure>
        <div className="team-profile-content">
          <div className="team-profile-kicker"></div>
          <h2>{leadEngineerProfile.name}</h2>
          <p className="team-profile-role">{leadEngineerProfile.role}</p>
          <p className="team-profile-bio">{leadEngineerProfile.bio}</p>
          <div className="team-profile-expertise">
            <h3>Areas of expertise</h3>
            <ul>{leadEngineerProfile.expertise.map((skill) => <li key={skill}>{skill}</li>)}</ul>
          </div>
          <div className="team-profile-socials">
            <span>Professional profiles</span>
            {leadEngineerProfile.socialLinks.length
              ? leadEngineerProfile.socialLinks.map((social) => <a key={social.label} href={social.href} target="_blank" rel="noreferrer">{social.label}</a>)
              : <small>Public profile links not supplied</small>}
          </div>
        </div>
      </article>
    </section>
    <section className="page-section container team-profile-section">
      <div className="section-intro-row">
        
      </div>
      <article className="team-profile-card" data-stagger-item data-hover-card>
        <figure className="team-profile-image" data-image-reveal>
          <img src={socialMediaManagerProfile.image} alt={socialMediaManagerProfile.imageAlt} />

        </figure>
        <div className="team-profile-content">
          <div className="team-profile-kicker"></div>
          <h2>{socialMediaManagerProfile.name}</h2>
          <p className="team-profile-role">{socialMediaManagerProfile.role}</p>
          <p className="team-profile-bio">{socialMediaManagerProfile.bio}</p>
          <div className="team-profile-expertise">
            <h3>Areas of expertise</h3>
            <ul>{socialMediaManagerProfile.expertise.map((skill) => <li key={skill}>{skill}</li>)}</ul>
          </div>
          <div className="team-profile-socials">
            <span>Professional profiles</span>
            {socialMediaManagerProfile.socialLinks.length
              ? socialMediaManagerProfile.socialLinks.map((social) => <a key={social.label} href={social.href} target="_blank" rel="noreferrer">{social.label}</a>)
              : <small>Public profile links not supplied</small>}
          </div>
        </div>
      </article>
    </section>

    <section className="team-capabilities-section">
      <div className="container">
        <div className="section-intro-row">
          <SectionHeading eyebrow="Delivery capabilities" title="The broader skills," accent="matched to each project." description="The project team and responsibilities are defined around the organization’s requirements and agreed scope." />
        </div>
        <div className="team-grid discipline-grid" data-stagger-group>
          {deliveryDisciplines.map((discipline) => <article className="discipline-card" data-stagger-item data-hover-card key={discipline.number}>
            <div className="team-card-head"><span className="team-initials">{discipline.number}</span><span className="team-expertise">{discipline.expertise}</span></div>
            <h3>{discipline.title}</h3>
            <p className="team-bio">{discipline.copy}</p>
          </article>)}
        </div>
      </div>
    </section>

    <section className="team-values-section">
      <div className="container team-values" data-scroll-reveal>
        <h2>Business context.<br /><em>Technical implementation.</em></h2>
        <p>Clear responsibilities and knowledge transfer connect project decisions to the people who operate the solution.</p>
      </div>
    </section>
    <ContactBand eyebrow="Talk to our technology team" title="Bring your business" accent="and technical questions." />
  </article>;
}
