type ExperienceEntry = {
  company: string
  organization?: string
  role: string
  duration: string
  location?: string
  current?: boolean
  responsibilities: string[]
  technologies: string[]
}

const experiences: ExperienceEntry[] = [
  {
    company: 'Wexa AI',
    organization: 'Visionwexa Software Private Limited',
    role: 'Software Development Engineer Intern',
    duration: 'December 2026 – Present',
    location: 'Hyderabad, India · On-site',
    current: true,
    responsibilities: [
      'Contributing to Wexa Fabric, an enterprise AI automation platform for AI agents and multi-agent workflows.',
      'Working on backend systems, API integrations, enterprise connectors, and workflow automation.',
      'Performing functional, integration, and end-to-end testing; investigating defects, root causes, and technical solutions.',
      'Validating API gateway functionality, governance, approval workflows, and lifecycle management.',
      'Working with containerized development environments and distributed system components.',
      'Collaborating with engineering teams on platform reliability and feature validation.',
    ],
    technologies: [
      'Python',
      'REST APIs',
      'Docker',
      'Git',
      'PostgreSQL',
      'Redis',
      'AI Agents',
      'Enterprise Automation',
      'Software Testing',
    ],
  },
  {
    company: 'Unified Mentor',
    role: 'Web Development Intern',
    duration: 'June 2025 – July 2025',
    responsibilities: [
      'Developed responsive web applications using modern web technologies and translated requirements into functional interfaces.',
      'Implemented reusable components and interactive web features.',
      'Debugged issues, performed functional testing, and improved user interfaces.',
      'Gained practical experience with the software development lifecycle and project implementation.',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'Web Development', 'Git'],
  },
]

export default function Experience() {
  return (
    <section className="panel experience-panel" id="experience" aria-labelledby="experience-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow"><i className="bi bi-briefcase" aria-hidden="true" /> &nbsp; CAREER JOURNEY</p>
          <h2 id="experience-title">Professional Experience</h2>
        </div>
      </div>
      <div className="experience-list">
        {experiences.map((experience) => (
          <article className="experience-card" key={experience.company}>
            <div className="experience-heading">
              <div>
                <h3>{experience.company}</h3>
                {experience.organization && <p className="experience-organization">{experience.organization}</p>}
                <p className="experience-role">{experience.role}</p>
              </div>
              {experience.current && (
                <span className="training-status experience-status">
                  <i aria-hidden="true" /> Currently Working
                </span>
              )}
            </div>
            <div className="experience-meta">
              <span><i className="bi bi-calendar3" aria-hidden="true" /> {experience.duration}</span>
              {experience.location && (
                <span><i className="bi bi-geo-alt" aria-hidden="true" /> {experience.location}</span>
              )}
            </div>
            <h4 className="experience-subheading">Responsibilities</h4>
            <ul className="experience-responsibilities">
              {experience.responsibilities.map((responsibility) => (
                <li key={responsibility}>{responsibility}</li>
              ))}
            </ul>
            <div className="experience-technologies">
              <h4 className="experience-subheading">Technologies</h4>
              <div className="tag-row">
                {experience.technologies.map((technology) => <span key={technology}>{technology}</span>)}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
