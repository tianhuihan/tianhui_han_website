import { BrowserRouter as Router, Routes, Route, Link, NavLink, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import './index.css';

// npm run build
// npm run deploy

const navLinkClass = ({ isActive }) =>
  `hover:underline hover:text-blue-600 ${isActive ? 'font-bold text-blue-900' : 'text-gray-700'}`;

function App() {
  return (
    <Router basename="/tianhui_han_website">
      <div className="min-h-screen bg-white text-gray-900 font-mono ">
        <header className="bg-gray-100 px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <Link to="/" className="text-2xl font-bold text-gray-900">Tianhui (Tiffany) Han</Link>
          <nav className="flex items-center gap-8">
            <NavLink to="/" end className={navLinkClass}>Home</NavLink>
            <NavLink to="/projects" className={navLinkClass}>Projects</NavLink>
            <a href="/tianhui_han_website/Tiffany_s_Robotics_Resume.pdf" target="_blank" rel="noopener noreferrer" className={navLinkClass({ isActive: false })}>Resume</a>
          </nav>
        </header>

        <main className="p-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

      </div>
    </Router>
  );
}

function Home() {
  const navigate = useNavigate();

  const scrollToPublications = () => {
    document.getElementById('publications_section').scrollIntoView({
      behavior: 'smooth'
    });
  };

  return (
    <div>
      <div className="flex items-center gap-8">
        {/* Left side - Image */}
        <div className="flex-shrink-0">
          <img
            // src="/pictures/profile.png"
            src="/tianhui_han_website/pictures/profile.png"
            alt="Tiffany Han3"
            className="w-64 h-64 object-cover rounded-lg"
          />
        </div>

        {/* Right side - Content */}
        <div className="flex-1">
          <p className="mb-6">Hi! I'm a Master's in Robotics (MSR) student at Carnegie Mellon University, graduating in May 2027.
            My research interests are in robot learning, reinforcement learning, manipulation, and assistive robotics.
            Currently, I'm working on attention-aware robot-assisted feeding at the Robotic Caregiving and Human Interaction (RCHI) lab,
            advised by Professor Zackory Erickson. In summer 2026, I interned at Persona AI, where I worked on
            VLA post-training for bimanual manipulation. Previously, I worked with Professor Zeynep Temel
            on physics simulation and reinforcement learning of soft, foldable origami mechanisms.
          </p>
          <div className="space-x-4 mb-6">
            <button className="bg-blue-900 text-white px-4 py-2 rounded hover:bg-blue-600" onClick={() => navigate('/projects')}>View Projects</button>
            <button className="bg-blue-300 text-black px-4 py-2 rounded hover:bg-blue-500" onClick={scrollToPublications}>View Publications</button>
            <button onClick={() => window.open('/tianhui_han_website/Tiffany_s_Robotics_Resume.pdf')} className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-500">Download Resume</button>
          </div>

          {/* Social Media Links Row */}
          <div className="flex items-center space-x-4">
            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/tianhui467/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-800 transition-colors"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/hea467"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-700 hover:text-gray-900 transition-colors"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
            </a>

            {/* Email with hover tooltip */}
            <div className="relative group">
              <a
                href="mailto:tianhui2@andrew.cmu.edu"
                className="text-red-600 hover:text-red-800 transition-colors"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
              </a>
              {/* Tooltip */}
              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-1 bg-gray-800 text-white text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                tianhui2@andrew.cmu.edu
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Rest of your components */}
      <div className="mt-12">
        <TechExp />
      </div>
      <div className="mt-12">
        <Publications />
      </div>
    </div>
  );
}

function About() {
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">About Me</h2>
      <p>
        I'm starting my Master's in Robotics at CMU. My interests lie at the intersection of simulation, AI, and robotics.
        I also enjoy teaching and creative design work. This site is a growing showcase of the things I’m passionate about.
      </p>
    </div>
  );
}

function TechExp() {
  const TechExps = [
    {
      title: 'Machine Learning for Manipulation Intern',
      info: "Persona AI, Houston, TX (May 2026 - Aug 2026)",
      description: `Implemented an end-to-end DAgger-based VLA post-training pipeline for bimanual manipulation, improving success
      by 50%+ on a long-horizon welding-cable manipulation task through corrective demonstrations. Developed VLA & residual RL
      and HIL-SERL pipelines for contact-rich manipulation, achieving 80%+ success. Improved deployment robustness with
      stagnation detection, action-chunk resets, and action resampling.`,
      tech: ['VLA', 'DAgger', 'Residual RL', 'HIL-SERL']
    },
    {
      title: 'Robotics Graduate Research Assistant, ML & Assistive Robotics',
      info: "DESiN LLC - Obi Assistive Devices Division & CMU Robotics Institute (Aug 2025 - present)",
      description: `Built a real-time perception pipeline for assistive feeding, extracting facial & pose features for attentiveness
      inference. Trained and evaluated temporal attention models using MLP, TCN, Transformer, and VLM baselines with
      subject-independent validation. Optimized 1.2k-feature extraction and inference for real-time deployment on robotic
      feeding systems.`,
      tech: ['Assistive Robotics', 'VLM', 'Deep Learning', 'Transformer', 'TCN']
    },
    {
      title: 'Robotics AI Intern',
      info: "CMU Robotics Institute (Jun 2025 - Aug 2025)",
      description: `Built training pipelines & collected 100+ demonstrations to train DreamerV3 world models on 3 manipulation tasks.
      Analyzed learned-dynamics and control failure modes to improve predictive modeling for deformable manipulation.`,
      tech: ['DreamerV3', 'World Models', 'Deformable Manipulation']
    },
    {
      title: 'Undergraduate Research Fellowship, Simulation & Deep Learning',
      info: "Carnegie Mellon University (May 2024 - May 2025)",
      description: `Built a simulation framework for 20+ origami mechanisms using MuJoCo flex-body physics and geometry processing.
      Trained goal-conditioned SAC/PPO policies and optimized mechanism designs using simulation-based search.`,
      tech: ['MuJoCo', 'PyTorch', 'RL', 'PPO', 'SAC']
    },
    {
      title: 'Mathematics Research Intern',
      info: "Carnegie Mellon University (May 2022 - Dec 2022)",
      description: `Investigated structural properties of convex code realizations and developed algorithms for axis-parallel
      box embeddings.`,
      tech: ['Mathematics', 'Research']
    },
    {
      title: 'Teaching Assistant',
      info: "Carnegie Mellon University (2022-2023)",
      description: `Coordinated with professor and led two weekly recitations of 20+ students in a 200+ students course, assisted in problem
                    writing, and graded coursework.`,
      tech: ['C', 'Communication', 'Teaching']
    },
  ];
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Technical Experiences</h2>
      <div className="space-y-6">
        {TechExps.map((exp, idx) => (
          <div key={idx} className="border p-4 rounded shadow-sm group">
            <h3 className="text-xl font-bold transition-colors duration-200">{exp.title}</h3>
            <p className="text-sm text-gray-600">{exp.info}</p>
            <p className="mt-2 mb-2">{exp.description}</p>
            <p className="text-sm text-gray-600">Tech: {exp.tech.join(', ')}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Projects() {
  const sampleProjects = [
    {
      title: 'Tactile-Aware RL for Contact-Rich Manipulation in Simulation',
      info: "2025",
      description: `Explored tactile sensing for contact-rich manipulation in simulation, using the TacEx simulator to model
      GelSight sensors inside Isaac Sim. Showed that adding tactile signals to the policy's observations improves
      reinforcement learning performance.`,
      tech: ['Isaac Sim', 'TacEx', 'GelSight', 'PPO']
    },
    {
      title: 'Autonomous Mobile Robot Navigation & Racing',
      info: "2025",
      link: "https://www.cs.cmu.edu/mobot/index.html",
      description: `Formulated and built an autonomous mobile robot which plans and execute
       given course map in real-time. Second place at CMU's annual mobile robot competition.`,
      tech: ['CV', 'Planning', 'PID', 'CAD']
    },
    {
      title: 'Raft Consensus Algorithm - Distributed Systems Project',
      info: "October 2024",
      description: `Accomplished fault-tolerant distributed consensus in Go, ensuring log consistency across replicas. Performed leader
          election, log replication, and commit mechanisms, handling network failures with RPCs and concurrency primitives.`,
      tech: ['Go', 'Distributed Systems']
    },
    {
      title: 'Multi-Objective Path Planning',
      info: "December 2023 - May 2024",
      link: "https://github.com/hea467/Algo-Tour-Planning",
      description: `Constructed a greedy BFS-based path planning algorithm to optimize robot navigation in a 200+ node environment at
      CMU's Gates Center. Performed genetic algorithms (crossover & mutation) for performance comparison, honing
      efficiency and adaptability.`,
      tech: ['Python', 'AI', 'Genetic Algorithms']
    }
  ];
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4" id="project_section">Projects</h2>
      <div className="space-y-6">
        {sampleProjects.map((project, idx) => (
          <div key={idx} className={`border p-4 rounded shadow-sm hover:scale-105 hover:shadow-md transition-all duration-200 group ${project.link ? 'cursor-pointer' : ''}`}>
            <h3 className="text-xl font-bold group-hover:text-blue-800 transition-colors duration-200"
              onClick={() => project.link && window.open(project.link, '_blank')}>{project.title}</h3>
            <p className="text-sm text-gray-600">{project.info}</p>
            {project.description && <p className="mt-2 mb-2">{project.description}</p>}
            <p className="text-sm text-gray-600">Tech: {project.tech.join(', ')}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Publications() {
  const samplePublications = [
    {
      title: 'Submission on human attention in human-robot interaction',
      description: 'Under review, International Conference on Human-Robot Interaction (HRI), 2027'
    },
    {
      title: 'From Fold to Function: Dynamic Modeling and Simulation-Driven Design of Origami Mechanisms',
      description: '9th IEEE-RAS International Conference on Soft Robotics (RoboSoft), 2026',
      link: "https://arxiv.org/abs/2511.10580"
    },
    {
      title: 'Dynamic Modeling and Interactive Design of Origami Mechanisms',
      description: 'ICRA Multi-Stable and Origami-based Soft Robots Workshop, 2025',
      link: "/tianhui_han_website/Tianhui_Han_ICRA_Workshop.pdf"
    },
    {
      title: 'Realizing convex codes with axis-parallel boxes',
      description: 'Involve, a Journal of Mathematics, 2024',
      link: "https://msp.org/involve/2024/17-4/p05.xhtml"
    },
  ];
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4" id="publications_section">Publications</h2>
      <div className="space-y-6">
        {samplePublications.map((pub, idx) => (
          <div
            key={idx}
            className={`border p-4 rounded shadow-sm hover:scale-105 hover:shadow-md transition-all duration-200 group ${pub.link ? 'cursor-pointer' : ''}`}
            onClick={() => pub.link && window.open(pub.link, '_blank')}>
            <h3 className="text-xl font-bold group-hover:text-blue-800 transition-colors duration-200">{pub.title}</h3>
            <p className="text-sm text-gray-600">{pub.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = e => {
    e.preventDefault();
    alert('Thanks for your message!');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Contact</h2>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <input name="name" value={form.name} onChange={handleChange} placeholder="Your Name" className="block w-full p-2 border rounded" />
        <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Your Email" className="block w-full p-2 border rounded" />
        <textarea name="message" value={form.message} onChange={handleChange} placeholder="Your Message" className="block w-full p-2 border rounded" rows="4" />
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Send</button>
      </form>
    </div>
  );
}

export default App;
