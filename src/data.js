// All site content lives here. To fill in a placeholder:
//   1. set `thumb` to { image } or { video, poster } (paths relative to public/)
//   2. add a page in src/pages and register it in src/App.jsx
//   3. set `placeholder: false`

export const BASE = '/tianhui_han_website/';
export const SITE = 'https://tianhuihan.github.io' + BASE;
export const asset = (path) => BASE + path;

export const LINKS = {
  email: 'tianhui2@andrew.cmu.edu',
  scholar: 'https://scholar.google.com/citations?user=B2kamRUAAAAJ&hl=en',
  github: 'https://github.com/tianhuihan',
  linkedin: 'https://www.linkedin.com/in/tianhui467/',
  cv: asset('Tiffany_s_Robotics_Resume.pdf'),
};

export const PUBLICATIONS = [
  {
    slug: 'competing-for-attention',
    title: 'Competing for Attention: Designing for Engagement Elicitation in Human-Robot Interaction',
    authors: ['Yuanliu Huang*', 'Tianhui Han*', 'Kavya Puthuveetil*', 'Janavi Gupta', 'Joshua Shah', 'Zackory Erickson'],
    venue: 'ACM/IEEE International Conference on Human-Robot Interaction (HRI), 2027',
    note: 'To appear',
    summary: 'How younger and older adults respond when a robot asks for their attention through motion, voice, touch, or light.',
    thumb: { image: 'media/thumbs/competing-for-attention.webp' },
    links: [],
    placeholder: true,
  },
  {
    slug: 'fold-to-function',
    title: 'From Fold to Function: Simulation-Driven Design of Origami Mechanisms',
    authors: ['Tianhui Han', 'Shashwat Singh', 'Sarvesh Patil', 'Zeynep Temel'],
    venue: 'IEEE-RAS International Conference on Soft Robotics (RoboSoft), 2026',
    summary: 'Draw a crease pattern, get a deformable MuJoCo model, and optimize the design in simulation before building it.',
    thumb: { video: 'media/fold-to-function/catapult-hardware.mp4', poster: 'media/fold-to-function/catapult-hardware.jpg' },
    links: [
      { label: 'Paper', href: 'https://arxiv.org/pdf/2511.10580' },
      { label: 'arXiv', href: 'https://arxiv.org/abs/2511.10580' },
      { label: 'Code', href: 'https://github.com/tianhuihan/Origami-MuJoCo-Simulation-GUI' },
    ],
    placeholder: false,
  },
  {
    slug: 'interactive-origami-design',
    title: 'Dynamic Modeling and Interactive Design of Origami Mechanisms',
    authors: ['Tianhui Han', 'Sarvesh Patil', 'Zeynep Temel'],
    venue: 'ICRA Workshop on Multi-Stable and Origami-based Soft Robots, 2025',
    summary: 'The workshop paper that introduced the crease-pattern interface behind From Fold to Function.',
    thumb: { video: 'media/interactive-origami-design/interact.mp4', poster: 'media/interactive-origami-design/interact.jpg' },
    links: [{ label: 'Paper', href: asset('Tianhui_Han_ICRA_Workshop.pdf') }],
    placeholder: false,
  },
  {
    slug: 'convex-codes',
    title: 'Realizing Convex Codes with Axis-Parallel Boxes',
    authors: ['Miguel Benitez', 'Siran Chen', 'Tianhui Han', 'R. Amzi Jeffs', 'Kinapal Paguyo', 'Kevin A. Zhou'],
    venue: 'Involve, a Journal of Mathematics, 2024',
    note: 'Authors listed alphabetically',
    summary: 'Which intersection patterns of convex sets can be realized using only axis-parallel boxes.',
    thumb: { image: 'media/thumbs/convex-codes.webp' },
    links: [
      { label: 'Journal', href: 'https://msp.org/involve/2024/17-4/p05.xhtml' },
      { label: 'arXiv', href: 'https://arxiv.org/abs/2209.02486' },
    ],
    placeholder: true,
  },
];

export const PROJECTS = [
  {
    slug: 'gpu-pose-alignment',
    title: 'Differentiable GPU camera pose alignment for RGB-D',
    date: 'Fall 2026',
    summary: 'A fused CUDA backward kernel that carries point-cloud gradients to camera pose, 4 to 5 times faster than the unfused baseline.',
    tech: 'CUDA, C++, Python',
    thumb: { video: 'media/thumbs/gpu-pose-alignment.mp4', poster: 'media/thumbs/gpu-pose-alignment.jpg' },
    thumbNote: 'Two depth frames, in red and cyan, turning white where they align. Frames from the TUM RGB-D dataset (CC BY 4.0).',
    team: 'Team project with Yuanliu Huang and Maggie Cai',
    links: [],
    placeholder: true,
  },
  {
    slug: 'tactile-rl',
    title: 'Tactile-aware RL for contact-rich manipulation',
    date: 'Fall 2025',
    summary: 'Recurrent PPO policies with simulated GelSight feedback learned 2 to 3 times faster and held more stable contact.',
    tech: 'Isaac Sim, TacEx, GelSight, PPO',
    team: 'Team project',
    thumb: { image: 'media/thumbs/tactile-rl.webp' },
    thumbNote: 'Simulated contact-rich tasks: peg insertion, nut threading, and gear meshing.',
    links: [],
    placeholder: true,
  },
  {
    slug: 'mobot',
    title: 'Autonomous mobile robot racing',
    date: 'Spring 2025',
    summary: "A line-following robot with real-time navigation. Second place in CMU's Mobot competition.",
    tech: 'Computer vision, planning, PID, CAD',
    thumb: { video: 'media/thumbs/mobot.mp4', poster: 'media/thumbs/mobot.jpg' },
    links: [{ label: 'Competition', href: 'https://www.cs.cmu.edu/mobot/index.html' }],
    placeholder: true,
  },
];

export const EXPERIENCE = [
  {
    role: 'Machine Learning for Manipulation Intern',
    place: 'Persona AI, Houston',
    date: 'May 2026 – Aug 2026',
    points: [
      'Built a DAgger pipeline to fine-tune a vision-language-action model from corrective demonstrations, improving success by over 50% on a long-horizon bimanual welding-cable task.',
      'Trained residual RL on top of a frozen VLA policy, and deployed a human-in-the-loop HIL-SERL policy with over 80% success on real-world welding torch insertion.',
    ],
  },
  {
    role: 'Graduate Researcher',
    place: 'Robotic Caregiving and Human Interaction Lab, CMU, with Prof. Zackory Erickson',
    date: 'Aug 2025 – present',
    points: [
      'Building a vision-language agent for wheelchair-mounted manipulation that localizes targets in 3D, verifies grasps, and recovers from failures.',
      'Built a real-time attention classifier for the Obi feeding robot with DESiN LLC, reaching 82.9% balanced accuracy in leave-one-subject-out evaluation.',
    ],
  },
  {
    role: 'Robotics Research Intern',
    place: 'Intent Robotics Lab and ZoomLab, CMU, with Prof. Andrea Bajcsy',
    date: 'Jun 2025 – Aug 2025',
    points: ['Collected demonstrations, trained DreamerV3 world models, and analyzed prediction errors for deformable manipulation.'],
  },
  {
    role: 'Undergraduate Researcher',
    place: 'ZoomLab, CMU, with Prof. Zeynep Temel',
    date: 'May 2024 – Aug 2025',
    points: [
      'Built the simulation framework behind From Fold to Function and used it to model more than 20 origami mechanisms.',
      'Trained goal-conditioned SAC and PPO policies for 12 structures.',
    ],
  },
];

const HOME_DESCRIPTION =
  "Tianhui (Tiffany) Han is a Master's in Robotics student at Carnegie Mellon University working on robot manipulation and learned policies that respond to human intent and signals.";

// Used by vite.config.js to emit a real HTML file, with its own title and
// link preview, for every page. GitHub Pages has no server-side routing.
export const ROUTES = [
  { path: '', title: 'Tianhui (Tiffany) Han', description: HOME_DESCRIPTION, image: 'pictures/profile.webp' },
  ...[...PUBLICATIONS, ...PROJECTS].map((p) => ({
    path: `projects/${p.slug}`,
    title: p.title,
    description: p.summary,
    image: p.thumb?.poster ?? p.thumb?.image,
    noindex: p.placeholder,
  })),
];
