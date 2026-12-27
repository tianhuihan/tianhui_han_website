import { Link } from 'react-router-dom';
import { asset, EXPERIENCE, PROJECTS, PUBLICATIONS } from '../data';
import BoopDog from '../BoopDog';
import { Authors, ContactLinks, Thumb } from '../components';

function EntryLinks({ item }) {
  return (
    <p className="links">
      <Link to={`/projects/${item.slug}`}>Project page</Link>
      {item.links.map((l) => <a key={l.label} href={l.href}>{l.label}</a>)}
    </p>
  );
}

export default function Home() {
  return (
    <>
      <section className="intro">
        <div>
          <h1>Tianhui (Tiffany) Han</h1>
          <p>
            I'm a Master's in Robotics (MSR) student at Carnegie Mellon University, graduating in May 2027. I develop
            robot manipulation systems and learned policies that perceive and respond to human intent and signals, with
            applications in assistive robotics such as feeding and shelf manipulation.
          </p>
          <p>
            I'm advised by Prof. Zackory Erickson in the Robotic Caregiving and Human Interaction (RCHI) Lab. In summer
            2026 I interned at Persona AI, working on VLA post-training for bimanual manipulation. Before that, I worked
            with Prof. Zeynep Temel on simulating and optimizing origami mechanisms.
          </p>
          <ContactLinks />
        </div>
        <img src={asset('pictures/profile.webp')} width="640" height="640" alt="Tianhui Han" />
      </section>

      <BoopDog />

      <section id="publications">
        <h2>Publications</h2>
        {PUBLICATIONS.map((pub, i) => (
          <article className="pub" key={pub.slug}>
            <Link to={`/projects/${pub.slug}`} tabIndex={-1} aria-hidden="true"><Thumb item={pub} index={i} /></Link>
            <div>
              <h3><Link to={`/projects/${pub.slug}`}>{pub.title}</Link></h3>
              <Authors names={pub.authors} />
              <p className="venue">{pub.venue}{pub.note && <span> ({pub.note.toLowerCase()})</span>}</p>
              <p>{pub.summary}</p>
              <EntryLinks item={pub} />
            </div>
          </article>
        ))}
        <p className="fine">* Equal contribution</p>
      </section>

      <section id="projects">
        <h2>Projects</h2>
        <div className="cards">
          {PROJECTS.map((project, i) => (
            <article key={project.slug}>
              <Link to={`/projects/${project.slug}`} tabIndex={-1} aria-hidden="true"><Thumb item={project} index={i + 1} /></Link>
              <h3><Link to={`/projects/${project.slug}`}>{project.title}</Link></h3>
              <p className="fine">{project.date}. {project.tech}</p>
              {project.team && <p className="fine">{project.team}</p>}
              <p>{project.summary}</p>
              <EntryLinks item={project} />
            </article>
          ))}
        </div>
      </section>

      <section id="experience">
        <h2>Experience</h2>
        {EXPERIENCE.map((job) => (
          <article className="job" key={job.role + job.date}>
            <p className="fine">{job.date}</p>
            <div>
              <h3>{job.role}</h3>
              <p className="fine">{job.place}</p>
              <ul>{job.points.map((point) => <li key={point}>{point}</li>)}</ul>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
