import { useState } from 'react';
import { asset } from '../data';
import { Authors, Loop } from '../components';

const dir = 'media/fold-to-function/';
const clip = (name) => ({ video: `${dir}${name}.mp4`, poster: `${dir}${name}.jpg` });

const FOLDS = [
  ['corrugation', 'Corrugation', 'V-shaped valley folds around a central ridge'],
  ['twist', 'Twist block', 'Coordinated folds that rotate the top face'],
  ['contract', 'Contract block', 'A closed block that contracts horizontally'],
];

const INTERACTIONS = [
  ['gripper', 'Gripper', 'Closes around a sphere and lifts it (2x speed)'],
  ['walker', 'Walker', 'Moves forward by contracting and releasing'],
  ['balance', 'Balancing table', 'Actuates its legs to roll a sphere on top'],
];

// Tables I and II of the paper, in centimeters.
const RESULTS = [
  { design: 'Initial design', sim: 10.84, real: 30.8, sd: 4.29 },
  { design: '8th generation', sim: 42.77, real: 52.9, sd: 0.52 },
  { design: 'Optimized design', sim: 47.17, real: 57.0, sd: 1.81 },
];

const BIBTEX = `@inproceedings{han2026fold,
  title         = {From Fold to Function: Simulation-Driven Design of Origami Mechanisms},
  author        = {Han, Tianhui and Singh, Shashwat and Patil, Sarvesh and Temel, Zeynep},
  booktitle     = {2026 IEEE 9th International Conference on Soft Robotics (RoboSoft)},
  pages         = {843--850},
  year          = {2026},
  eprint        = {2511.10580},
  archivePrefix = {arXiv},
  primaryClass  = {cs.RO}
}`;

function Figure({ name, width, height, alt, children, className }) {
  return (
    <figure className={className}>
      <img src={asset(`${dir}${name}.webp`)} width={width} height={height} alt={alt} loading="lazy" />
      <figcaption>{children}</figcaption>
    </figure>
  );
}

function Clips({ items }) {
  return (
    <div className="clips">
      {items.map(([name, title, text]) => (
        <figure key={name}>
          <Loop {...clip(name)} label={`${title}: ${text}`} />
          <figcaption><strong>{title}.</strong> {text}.</figcaption>
        </figure>
      ))}
    </div>
  );
}

function Bar({ kind, label, value, children }) {
  return (
    <div className="bar">
      <span className="bar-label">{label}</span>
      <span className="bar-track"><span className={`bar-fill ${kind}`} style={{ width: `${(value / 60) * 100}%` }} /></span>
      <span className="bar-value">{children}</span>
    </div>
  );
}

function CopyBibtex() {
  const [status, setStatus] = useState('Copy');
  const copy = () => navigator.clipboard.writeText(BIBTEX)
    .then(() => setStatus('Copied'), () => setStatus('Copy failed'));
  return <button type="button" onClick={copy} aria-live="polite">{status}</button>;
}

export default function FoldToFunction({ item }) {
  return (
    <article className="project">
      <header className="project-head">
        <h1><span className="title-line">From Fold to Function: </span>Simulation-Driven Design of Origami Mechanisms</h1>
        <Authors names={item.authors} />
        <p className="venue">Robotics Institute, Carnegie Mellon University</p>
        <p className="venue">{item.venue}</p>
        <p className="buttons">
          {item.links.map((l) => <a key={l.label} href={l.href}>{l.label}</a>)}
          <a href="#video">Video</a>
          <a href="#bibtex">BibTeX</a>
        </p>
      </header>

      <div className="hero">
        <figure>
          <Loop {...clip('catapult-sim')} label="Simulated origami catapult throwing a small sphere" />
          <figcaption>Simulated in MuJoCo</figcaption>
        </figure>
        <figure>
          <Loop {...clip('catapult-hardware')} label="3D-printed red origami catapult throwing a small projectile past a tape measure" />
          <figcaption>Printed and thrown in hardware</figcaption>
        </figure>
      </div>

      <section className="text">
        <h2>Abstract</h2>
        <p>
          Origami-inspired mechanisms can transform flat sheets into functional three-dimensional dynamic structures that
          are lightweight, compact, and capable of complex motion. These properties make origami increasingly valuable in
          robotic and deployable systems. However, accurately simulating their folding behavior and interactions with the
          environment remains a challenge. To address this, we present a design framework for origami mechanism simulation
          that utilizes MuJoCo's deformable body capabilities. In our approach, origami sheets are represented as graphs of
          interconnected deformable elements with user-specified constraints such as creases and actuation, defined through
          an intuitive graphical user interface (GUI). This framework allows users to generate physically consistent
          simulations that capture both the geometric structure of origami mechanisms and their interactions with external
          objects and surfaces. We demonstrate our method's utility through a case study on an origami catapult, where
          design parameters are optimized in simulation using the Covariance Matrix Adaptation Evolution Strategy (CMA-ES)
          and validated experimentally on physical prototypes. The optimized structure achieves improved throwing
          performance, illustrating how our system enables simulation-driven origami design, optimization, and analysis.
        </p>
      </section>

      <Figure name="overview" width="2241" height="543"
        alt="Pipeline from design specification, to simulation and optimization in a feedback loop, to hardware validation">
        Define a design in the GUI, simulate and optimize it in MuJoCo, then build the best one.
      </Figure>

      <section>
        <h2>From crease pattern to simulation</h2>
        <div className="split">
          <div>
            <p>
              You draw an origami sheet as a graph: key points, creases, and panels, plus which points can move and which
              are actuated. The framework triangulates each panel and exports a MuJoCo model made of flexible sheets.
            </p>
            <p>
              Panels that share key points are coupled through them, so the sheet folds as one mechanism and can push, carry,
              or throw other objects in the scene.
            </p>
          </div>
          <figure>
            <Loop {...clip('gui-demo')} label="Drawing key points, creases and panels in the design interface" />
            <figcaption>Defining a single fold in the GUI.</figcaption>
          </figure>
        </div>
        <Figure name="gui-to-mujoco" width="1088" height="447" className="medium"
          alt="A triangular crease pattern with labeled panels, key points, creases and actuation, converted to a MuJoCo model">
          Key points are purple, actuated points yellow, and creases red. Raising the arm tips folds the flat sheet into a
          table that moves a sphere.
        </Figure>
      </section>

      <section>
        <h2>Mechanisms</h2>
        <p className="text">The same pipeline handles open sheets and closed blocks. Closing a block currently takes a manual step: merging
          the key points where its panels meet.</p>
        <Clips items={FOLDS} />
        <p className="text">Because the models live in a general physics engine, they can interact with objects and the ground.</p>
        <Clips items={INTERACTIONS} />
      </section>

      <section>
        <h2>Optimizing a catapult</h2>
        <div className="split">
          <div>
            <p>
              The catapult turns a sideways pull into an upward throw. We searched over two parameters, the fold
              angle θ and the arm length <i>l</i>, to throw a 1 g sphere as far as possible.
            </p>
            <p>
              A sweep of 2,880 designs found a best throw of 46.4 cm. CMA-ES runs from random starting points converged to
              the same region and did slightly better: 47.2 cm at θ ≈ 115.5° and <i>l</i> ≈ 10.2 cm.
            </p>
          </div>
          <Figure name="heatmap" width="1068" height="769"
            alt="Heatmap of throwing distance over arm length and fold angle, with optimization paths converging at short arms and sharp angles">
            Average simulated distance in meters (darker is farther), with CMA-ES paths over 200 generations.
          </Figure>
        </div>
      </section>

      <section>
        <h2>Simulation predicts which design wins</h2>
        <p className="text">
          We 3D-printed three designs from one optimization run in PETG and threw with each three times. Real throws went
          farther than simulated ones, but the ranking was the same.
        </p>
        <div className="results">
          {RESULTS.map((r) => (
            <div key={r.design}>
              <h3>{r.design}</h3>
              <Bar kind="sim" label="Simulation" value={r.sim}>{r.sim.toFixed(1)} cm</Bar>
              <Bar kind="real" label="Hardware" value={r.real}>{r.real.toFixed(1)} ± {r.sd.toFixed(1)} cm</Bar>
            </div>
          ))}
          <p className="fine">Mean throwing distance. Hardware shows standard deviation over three trials.</p>
        </div>
        <div className="pair">
          <Figure name="designs" width="980" height="649" alt="Three red printed catapults with their arm lengths and fold angles">
            The three printed designs, each with its own arm length and fold angle.
          </Figure>
          <Figure name="setup" width="762" height="678" alt="Printed catapult on a blue base with two Dynamixel motors, dimensions labeled">
            Two Dynamixel motors rotate 75° outward to fire the catapult.
          </Figure>
        </div>
        <figure className="medium">
          <Loop {...clip('hardware-comparison')} label="Optimized and 8th-generation catapults thrown in hardware, one above the other" />
          <figcaption>Optimized design (top) and 8th generation (bottom), slowed 8x.</figcaption>
        </figure>
        <p className="text">
          The absolute gap comes from effects the model leaves out, such as crease stiffness, material properties, and
          manufacturing variation. For now the framework is best suited to comparing designs, not predicting exact distances.
        </p>
      </section>

      <section id="video">
        <h2>Video</h2>
        <video className="full-video" src={asset(`${dir}video.mp4`)} poster={asset(`${dir}hardware-comparison.jpg`)}
          controls playsInline preload="none" aria-label="Paper video" />
      </section>

      <section id="bibtex">
        <div className="bibtex-head"><h2>BibTeX</h2><CopyBibtex /></div>
        <pre>{BIBTEX}</pre>
      </section>
    </article>
  );
}
