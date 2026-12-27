import { Link } from 'react-router-dom';
import { Authors, Bibtex, Figure, Loop } from '../components';

const dir = 'media/interactive-origami-design/';
const clip = (name) => ({ video: `${dir}${name}.mp4`, poster: `${dir}${name}.jpg` });

const BIBTEX = `@inproceedings{han2025dynamic,
  title     = {Dynamic Modeling and Interactive Design of Origami Mechanisms},
  author    = {Han, Tianhui and Patil, Sarvesh and Temel, Zeynep},
  booktitle = {ICRA Workshop on Multi-Stable and Origami-based Soft Robots},
  year      = {2025}
}`;

export default function InteractiveOrigamiDesign({ item }) {
  return (
    <article className="project">
      <header className="project-head">
        <h1><span className="title-line">Dynamic Modeling and Interactive </span>Design of Origami Mechanisms</h1>
        <Authors names={item.authors} />
        <p className="venue">Carnegie Mellon University</p>
        <p className="venue">{item.venue}</p>
        <p className="buttons">
          {item.links.map((l) => <a key={l.label} href={l.href}>{l.label}</a>)}
          <a href="https://github.com/tianhuihan/Origami-MuJoCo-Simulation-GUI">Code</a>
          <a href="#bibtex">BibTeX</a>
        </p>
      </header>

      <div className="hero hero-even">
        <figure>
          <Loop {...clip('draw')} label="Drawing vertices, edges, a fold and two faces in the design interface" />
          <figcaption>Draw a sheet with one fold (6x speed)</figcaption>
        </figure>
        <figure>
          <Loop {...clip('interact')} label="A folded blue sheet flexing in MuJoCo as it is pushed and pulled" />
          <figcaption>Push and pull the same sheet in MuJoCo</figcaption>
        </figure>
      </div>

      <section className="text">
        <h2>Abstract</h2>
        <p>
          Origami-inspired robots leverage folding 2D surfaces to achieve complex 3D transformations with minimal
          actuation. However, accurately simulating folds, sheet properties, and the interactions of these mechanisms with
          other objects in their environments is challenging. In this paper, we introduce a design framework for origami
          mechanism simulation using MuJoCo's deformable body capabilities, accessible through an intuitive graphical user
          interface (GUI). We represent pre-folded origami sheets as a graph of interconnected deformable elements with
          user-specified constraints that define folds and actuation. MuJoCo's soft body simulation support allows us to
          reliably capture implicit compliance of deformable sheets as well as the dynamic interactions of the mechanisms
          with rigid objects and surfaces. This work enables efficient design analysis through an accessible tool for
          simulating origami mechanisms and mitigates physical prototyping iterations.
        </p>
      </section>

      <section>
        <h2>From a drawing to a model</h2>
        <ol className="text steps">
          <li>Place vertices and connect them with edges, then mark which edges are folds.</li>
          <li>Choose the directions each vertex can move in, and which vertices are actuated.</li>
          <li>Click inside each face. The tool finds the smallest closed region around the click that includes a fold.</li>
          <li>Each face is triangulated and exported to MuJoCo as a deformable body.</li>
        </ol>
        <Figure src={`${dir}overview.webp`} width="1395" height="598" className="medium"
          alt="A triangular crease pattern with faces, axis degrees of freedom and actuation defined in the GUI, converted to a MuJoCo model carrying a sphere">
          Purple circles are moving vertices, yellow marks linear actuators, black lines are boundaries, and red lines are folds.
        </Figure>
      </section>

      <section>
        <h2>Folded sheets that interact with objects</h2>
        <div className="split">
          <div>
            <p>
              This mechanism has four faces joined by three folds. Moving the vertices that touch the ground tilts the
              top face, which carries a rigid sphere.
            </p>
            <p>
              Forces spread across connected faces, so moving one vertex also slightly deforms the faces next to it.
            </p>
          </div>
          <figure>
            <Loop {...clip('balance')} label="A three-legged blue origami mechanism tilting to roll a green sphere across its top face" />
            <figcaption>Rolling a sphere by moving the mechanism's legs.</figcaption>
          </figure>
        </div>
      </section>

      <section>
        <h2>What came next</h2>
        <p className="text">
          We extended this framework to more mechanisms, design optimization, and hardware experiments
          in <Link to="/projects/fold-to-function">From Fold to Function</Link> (RoboSoft 2026).
        </p>
      </section>

      <Bibtex>{BIBTEX}</Bibtex>
    </article>
  );
}
