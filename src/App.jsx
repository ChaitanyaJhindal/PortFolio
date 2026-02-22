const links = {
  linkedin: "https://www.linkedin.com/in/chaitanya-jhindal-636b23289/",
  github: "https://github.com/ChaitanyaJhindal",
  portfolio: "https://portfolio-link",
  playbook: "https://drive.google.com/drive/folders/1LQcDWQXMoc-8Q8KijkL2bwufcY5oSOPH?usp=sharing",
};

const projects = [
  {
    title: "AI Sales Prediction Chatbot",
    time: "June 2025 - July 2025",
    tech: "Python, XGBoost, OpenAI API, Streamlit, Pandas, NumPy",
    linkLabel: "GitHub",
    link: "https://github.com/ChaitanyaJhindal/Sales_prediction_bot",
    points: [
      "Developed AI sales forecasting chatbot using XGBoost on 100k+ records, achieving 0.88 R2 score",
      "Implemented GPT-based NLP parsing and deployed Streamlit for real-time predictions",
    ],
  },
  {
    title: "FloatChat - Ocean Data Analysis System",
    time: "Sep 2025",
    tech: "Python, Groq API, Streamlit, Folium, Plotly, Pandas",
    linkLabel: "Demo",
    link: "https://floatchat-sih-argofloat.streamlit.app/",
    points: [
      "Developed AI-driven oceanographic analytics platform with NLP-powered geospatial dashboards",
      "Processed 100K+ oceanographic records, reducing analysis time by 50%",
    ],
  },
  {
    title: "Multimodal Offline RAG Chatbot",
    time: "Oct 2025",
    tech: "Python, LangChain, ChromaDB, Ollama, Whisper, YOLOv8, OCR",
    linkLabel: "Demo",
    link: "https://youtu.be/fW_X9dO-Agk?feature=shared",
    points: [
      "Engineered multimodal RAG chatbot enabling semantic search across text, image, audio",
      "Improved retrieval relevance by 30% with optimized vector database and local LLM",
    ],
  },
];

const internships = [
  {
    org: "TechBrawn IT Solutions",
    role: "Machine Learning Engineer Intern",
    time: "May 2024 - Jul 2024",
    points: [
      "Built XGBoost sales forecasting model on 100K+ SAP ERP records",
      "Integrated LLM-based NLP, reducing reporting time by 35%",
    ],
  },
  {
    org: "Institute of Innovation & Entrepreneurship (I2E), BMU",
    role: "Trainee",
    time: "Sept 2025 - Present",
    points: [
      "Scraped startup datasets and built investor database for deep-tech fit analysis",
      "Conducted deep-tech market research and competitive benchmarking studies",
    ],
  },
];

const achievements = [
  "SIH'23 Runner-Up - Top 2 among 40+ teams",
  "Completed Generative AI and Full-Stack Engineering programs",
  "Student Lead, FAST Lab - Onboarded 10+ MSMEs",
];

function App() {
  return (
    <div className="page">
      <header className="hero" id="top">
        <nav className="nav">
          <div className="logo">
            <span className="logo-mark">CJ</span>
            <span>Chaitanya Jhindal</span>
          </div>
          <div className="nav-links">
            <a href="#education">Education</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#achievements">Achievements</a>
          </div>
          <a className="cta" href={`mailto:chaitanya.jhindal.23cse@bmu.edu.in`}>
            Let's Talk
          </a>
        </nav>

        <div className="hero-grid">
          <div className="hero-text">
            <p className="eyebrow">B.Tech | Computer Science & Engineering | 2027</p>
            <h1>
              Building AI products that turn complex data into decisive momentum.
            </h1>
            <p className="subtext">
              I craft intelligent systems, data-first products, and automation pipelines
              with a focus on speed, clarity, and meaningful outcomes.
            </p>
            <div className="hero-actions">
              <a className="button primary" href={links.portfolio}>
                View Portfolio
              </a>
              <a className="button ghost" href={links.playbook}>
                Engineering Playbook
              </a>
            </div>
            <div className="contact-row">
              <span>8769140658</span>
              <span>chaitanya.jhindal.23cse@bmu.edu.in</span>
            </div>
            <div className="socials">
              <a href={links.linkedin}>LinkedIn</a>
              <a href={links.github}>GitHub</a>
              <a href={links.blueprint}>Change Blueprint</a>
            </div>
          </div>

          <div className="hero-card">
            <div className="hero-card-top">
              <p className="card-label">Focus Areas</p>
              <h2>ML Systems, Product Design, AI Platforms</h2>
            </div>
            <div className="metrics">
              <div>
                <h3>100K+</h3>
                <p>records modeled</p>
              </div>
              <div>
                <h3>0.88</h3>
                <p>R2 score in sales forecasting</p>
              </div>
              <div>
                <h3>30%</h3>
                <p>retrieval relevance gain</p>
              </div>
            </div>
            <div className="card-footer">
              <p>Based in India | Open to ambitious AI collaborations</p>
              <a className="button small" href={links.github}>
                Explore Work
              </a>
            </div>
          </div>
        </div>
      </header>

      <section className="section" id="education">
        <div className="section-title">
          <p>Education</p>
          <h2>Academic foundation with a research mindset.</h2>
        </div>
        <div className="grid-two">
          <div className="card">
            <h3>B.Tech, Computer Science & Engineering</h3>
            <p className="muted">2023 - 2027 | CGPA: 7.8 / 10</p>
            <p>Building a strong base in systems, AI, and full-stack engineering.</p>
          </div>
          <div className="card">
            <h3>CBSE - Higher Secondary</h3>
            <p className="muted">Science Stream | 82%</p>
            <p>Physics, Chemistry, Mathematics, and Computer Science focus.</p>
          </div>
          <div className="card">
            <h3>CBSE - Secondary</h3>
            <p className="muted">91%</p>
            <p>Consistent performance with leadership in academic projects.</p>
          </div>
          <div className="card gradient">
            <h3>BMU</h3>
            <p className="muted">BML Munjal University</p>
            <p>Hands-on innovation, entrepreneurship exposure, and maker culture.</p>
          </div>
        </div>
      </section>

      <section className="section" id="skills">
        <div className="section-title">
          <p>Skills</p>
          <h2>Full-stack engineering grounded in AI.</h2>
        </div>
        <div className="skills-grid">
          <div className="pill-set">
            <h4>Programming Languages</h4>
            <div>
              <span>JavaScript</span>
              <span>TypeScript</span>
              <span>Python</span>
              <span>Java</span>
              <span>C++</span>
            </div>
          </div>
          <div className="pill-set">
            <h4>Frameworks & Libraries</h4>
            <div>
              <span>LangChain</span>
              <span>LangGraph</span>
              <span>ReactJS</span>
              <span>NextJS</span>
              <span>Express</span>
              <span>Node.js</span>
              <span>Prisma</span>
            </div>
          </div>
          <div className="pill-set">
            <h4>Databases & Tools</h4>
            <div>
              <span>MySQL</span>
              <span>MongoDB</span>
              <span>Git</span>
              <span>Docker</span>
              <span>Neo4j</span>
              <span>ChromaDB</span>
            </div>
          </div>
          <div className="pill-set">
            <h4>Concepts</h4>
            <div>
              <span>OOP</span>
              <span>REST APIs</span>
              <span>Agile Development</span>
              <span>System Design</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="projects">
        <div className="section-title">
          <p>Projects</p>
          <h2>High-impact builds across ML, data, and product.</h2>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <div>
                <div className="project-head">
                  <h3>{project.title}</h3>
                  <span>{project.time}</span>
                </div>
                <p className="muted">Tech: {project.tech}</p>
                <ul>
                  {project.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
              <a className="button small" href={project.link}>
                {project.linkLabel}
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="experience">
        <div className="section-title">
          <p>Internship / Training</p>
          <h2>Hands-on execution with real-world constraints.</h2>
        </div>
        <div className="timeline">
          {internships.map((role) => (
            <div className="timeline-item" key={role.org}>
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <h3>{role.org}</h3>
                <p className="muted">
                  {role.role} | {role.time}
                </p>
                <ul>
                  {role.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="achievements">
        <div className="section-title">
          <p>Achievements & Responsibilities</p>
          <h2>Proof points of leadership and execution.</h2>
        </div>
        <div className="card-row">
          {achievements.map((item) => (
            <div className="highlight-card" key={item}>
              <p>{item}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="footer">
        <div>
          <h2>Let's build the next bold AI product.</h2>
          <p>
            Open to internships, research collaborations, and ambitious engineering
            conversations.
          </p>
        </div>
        <div className="footer-links">
          <a href={links.linkedin}>LinkedIn</a>
          <a href={links.github}>GitHub</a>
          <a href={links.portfolio}>Portfolio</a>
        </div>
        <p className="footer-note">© 2026 Chaitanya Jhindal. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
