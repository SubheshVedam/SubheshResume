const profile = {
  name: 'Subhesh Kumar',
  headline: 'DVP @ Vedam || AlgoPrep (Acq.) || Google || Pepcoding (Acq.) || DCE',
  location: 'Pune, Maharastra',
  summary: 'Entrepreneur for Life',
  email: 'subhesh1998@gmail.com',
  linkedin: 'https://www.linkedin.com/in/subhu9'
};

const experience = [
  {
    company: 'Vedam School of Technology',
    tenure: '1 year 1 month',
    roles: [
      {
        title: 'Deputy Vice President',
        dates: 'October 2025 - Present (5 months)',
        location: 'Pune, Maharastra'
      },
      {
        title: 'Assistant Vice President',
        dates: 'February 2025 - September 2025 (8 months)',
        location: 'Pune, Maharastra'
      }
    ]
  },
  {
    company: 'AlgoPrep',
    roles: [
      {
        title: 'Co-Founder',
        dates: 'May 2023 - Present (2 years 10 months)'
      }
    ],
    notes: [
      'Acquired by Vedam School of Technology (Westbridge backed company).'
    ]
  },
  {
    company: 'Google',
    roles: [
      {
        title: 'Software Engineer',
        dates: 'November 2023 - November 2024 (1 year 1 month)',
        location: 'Pune, Maharastra'
      }
    ]
  },
  {
    company: 'PepCoding',
    roles: [
      {
        title: 'Co-Founder',
        dates: 'May 2018 - June 2023 (5 years 2 months)',
        location: 'Pune, Maharastra'
      }
    ],
    notes: [
      'Acquired by Scaler (Sequoia and Tiger Global backed company).'
    ]
  }
];

const skills = ['Intrapreneurship', 'Angular', 'Entrepreneurship'];

const education = [
  {
    school: 'Delhi College of Engineering',
    degree: 'Bachelor of Technology - BTech'
  }
];

const pressLinks = [
  {
    label: 'Vedam School of Technology acquires AlgoPrep (Financial Express)',
    url: 'https://www.financialexpress.com/jobs-career/education-vedam-school-of-technology-acquires-algoprep-aims-to-launch-ai-native-tech-curriculum-3809339/'
  },
  {
    label: 'Scaler acquires PepCoding (Inc42)',
    url: 'https://inc42.com/buzz/scaler-acquires-delhi-based-edtech-startup-pepcoding/'
  }
];

export default function Page() {
  return (
    <div className="page">
      <header className="site-header">
        <nav className="nav">
          <a className="brand" href="#summary">{profile.name}</a>
          <div className="nav-links">
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
            <a href="#education">Education</a>
            <a href="#contact">Contact</a>
          </div>
          <a className="cta" href="/Profile.pdf" target="_blank" rel="noreferrer">
            Download PDF
          </a>
        </nav>
      </header>

      <main>
        <section id="summary" className="hero">
          <div className="hero-copy reveal" style={{ '--delay': '0s' }}>
            <p className="eyebrow">Resume</p>
            <h1>{profile.name}</h1>
            <p className="headline">{profile.headline}</p>
            <p className="lead">{profile.summary}</p>
            <p className="location">{profile.location}</p>
            <div className="hero-actions">
              <a className="button primary" href="/Profile.pdf" target="_blank" rel="noreferrer">
                View PDF Resume
              </a>
              <a className="button ghost" href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn Profile
              </a>
            </div>
          </div>

          <div className="hero-card reveal" style={{ '--delay': '0.15s' }}>
            <div className="hero-badge">Resume Snapshot</div>
            <div className="hero-meta">
              <p className="meta-title">Current</p>
              <p className="meta-detail">Deputy Vice President</p>
              <p className="meta-detail">Vedam School of Technology</p>
              <p className="meta-detail">Pune, Maharashtra, India</p>
            </div>
            <div className="contact-list">
              <div>
                <p className="contact-label">Email</p>
                <a className="contact-link" href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
              </div>
              <div>
                <p className="contact-label">LinkedIn</p>
                <a className="contact-link" href={profile.linkedin} target="_blank" rel="noreferrer">
                  linkedin.com/in/subhu9
                </a>
              </div>
              <div>
                <p className="contact-label">Location</p>
                <p className="contact-link">{profile.location}</p>
              </div>
            </div>
          </div>
        </section>

        <section id="experience" className="section">
          <div className="section-header">
            <div>
              <p className="eyebrow">Experience</p>
              <h2>Career timeline</h2>
            </div>
            <p className="section-note">Roles, titles, and milestones from the resume PDF.</p>
          </div>
          <div className="stack">
            {experience.map((item) => (
              <article className="experience-card reveal" style={{ '--delay': '0.05s' }} key={item.company}>
                <div className="experience-header">
                  <h3>{item.company}</h3>
                  {item.tenure ? <span className="experience-tenure">{item.tenure}</span> : null}
                </div>
                <div className="experience-roles">
                  {item.roles.map((role) => (
                    <div className="role" key={`${item.company}-${role.title}`}>
                      <p className="role-title">{role.title}</p>
                      <p className="role-meta">{role.dates}</p>
                      {role.location ? <p className="role-meta">{role.location}</p> : null}
                    </div>
                  ))}
                </div>
                {item.notes ? (
                  <div className="experience-notes">
                    {item.notes.map((note) => (
                      <p key={note}>{note}</p>
                    ))}
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="section">
          <div className="section-header">
            <div>
              <p className="eyebrow">Top Skills</p>
              <h2>Strengths highlighted in the resume</h2>
            </div>
          </div>
          <div className="chip-grid">
            {skills.map((skill) => (
              <span className="chip reveal" style={{ '--delay': '0.03s' }} key={skill}>
                {skill}
              </span>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-header">
            <div>
              <p className="eyebrow">Press</p>
              <h2>Acquisitions and coverage</h2>
            </div>
          </div>
          <div className="link-grid">
            {pressLinks.map((link) => (
              <a className="link-card reveal" style={{ '--delay': '0.05s' }} key={link.url} href={link.url} target="_blank" rel="noreferrer">
                <span>{link.label}</span>
                <span className="link-arrow">Read</span>
              </a>
            ))}
          </div>
        </section>

        <section id="education" className="section">
          <div className="section-header">
            <div>
              <p className="eyebrow">Education</p>
              <h2>Academic background</h2>
            </div>
          </div>
          <div className="stack">
            {education.map((item) => (
              <div className="education-card reveal" style={{ '--delay': '0.05s' }} key={item.school}>
                <h3>{item.school}</h3>
                <p>{item.degree}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact">
          <div>
            <p className="eyebrow">Contact</p>
            <h2>Reach me directly</h2>
            <p className="lead">This portfolio mirrors the resume PDF. Use the details below to connect.</p>
          </div>
          <div className="contact-card reveal" style={{ '--delay': '0.05s' }}>
            <div>
              <p className="contact-label">Email</p>
              <a className="contact-link" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </div>
            <div>
              <p className="contact-label">LinkedIn</p>
              <a className="contact-link" href={profile.linkedin} target="_blank" rel="noreferrer">
                linkedin.com/in/subhu9
              </a>
            </div>
            <div>
              <p className="contact-label">Location</p>
              <p className="contact-link">{profile.location}</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>Resume site for {profile.name}. Updated from the PDF profile.</p>
        <div className="footer-links">
          <a href="#summary">Back to top</a>
          <a href="/Profile.pdf" target="_blank" rel="noreferrer">PDF</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </footer>
    </div>
  );
}
