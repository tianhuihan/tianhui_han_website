import { useEffect, useRef, useState } from 'react';

// A little dog that rears up, boops a ball with its nose, chases it and boops
// it again. Plain SVG moved by requestAnimationFrame, one "hop" at a time: each
// hop starts and ends with nose touching ball.

const HEIGHT = 180;
const GROUND = HEIGHT - 8;
const GRAVITY = 400; // px/s^2
const MARGIN = 52; // keeps the dog inside the strip
const BALL = 7; // ball radius

// Dog geometry, facing right, feet at y = 0.
const HIP = [-14, -16];
const NECK = [15, -29];
const NOSE = [36, -34];
const REAR = 50; // body pitch when reared up, degrees
const NOD = 8; // head tilts back this much more at the boop

const rotate = ([x, y], deg, [cx, cy]) => {
  const a = (deg * Math.PI) / 180;
  const [dx, dy] = [x - cx, y - cy];
  return [cx + dx * Math.cos(a) - dy * Math.sin(a), cy + dx * Math.sin(a) + dy * Math.cos(a)];
};
// Ball centre at the moment of the boop, relative to the dog.
const nose = rotate(rotate(NOSE, -NOD, NECK), -REAR, HIP);
const CONTACT = [nose[0] + BALL * 0.5, nose[1] - BALL * 0.87];

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const smooth = (v) => v * v * (3 - 2 * v);

function nextHop(x, dir, width) {
  const distance = 90 + Math.random() * 110;
  const blocked = x + dir * distance > width - MARGIN || x + dir * distance < MARGIN;
  const newDir = blocked ? -dir : dir;
  const to = clamp(x + newDir * distance, MARGIN, Math.max(MARGIN, width - MARGIN));
  return { from: x, to, fromDir: dir, dir: newDir, time: 1.05 + Math.random() * 0.25 };
}

function draw(svg, hop, t) {
  const { from, to, fromDir, dir, time } = hop;
  const set = (name, transform) => svg.querySelector(`[data-part="${name}"]`).setAttribute('transform', transform);

  // Paws drop after the last boop, then lift again just in time for the next.
  const down = clamp(t / 0.24, 0, 1);
  const up = clamp((t - (time - 0.26)) / 0.26, 0, 1);
  const rear = Math.max(1 - smooth(down), up * up);

  const run = clamp((t - 0.12) / (time - 0.27), 0, 1);
  const x = from + (to - from) * smooth(run);
  const speed = 4 * run * (1 - run);
  const stride = Math.abs(x - from) / 8;
  const swing = Math.sin(stride) * 38 * speed;
  const face = fromDir + (dir - fromDir) * smooth(down);
  const bob = Math.abs(Math.sin(stride)) * 3 * speed;

  set('dog', `translate(${x} ${GROUND - bob}) scale(${face} 1)`);
  set('torso', `rotate(${-REAR * rear + Math.cos(stride) * 4 * speed} ${HIP})`);
  set('head', `rotate(${-10 + (10 - NOD) * rear} ${NECK})`);
  set('ear', `rotate(${speed * 25 + rear * 20} 17 -42)`);
  set('tail', `rotate(${Math.sin(t * 22) * 14} -20 -25)`);
  set('hind-near', `rotate(${swing} ${HIP})`);
  set('hind-far', `rotate(${-swing * 0.8} ${HIP})`);
  set('front-near', `rotate(${-swing - 72 * rear} 12 -17)`);
  set('front-far', `rotate(${swing * 0.8 - 42 * rear} 12 -17)`);

  const ballFrom = from + fromDir * CONTACT[0];
  const ballTo = to + dir * CONTACT[0];
  const ballX = ballFrom + (ballTo - ballFrom) * (t / time);
  const lift = (GRAVITY / 2) * t * (time - t);
  set('ball', `translate(${ballX} ${GROUND + CONTACT[1] - lift}) rotate(${dir * t * 300})`);
  set('ball-shadow', `translate(${ballX} ${GROUND}) scale(${1 - lift / 160})`);
  set('dog-shadow', `translate(${x} ${GROUND})`);
}

export default function BoopDog() {
  const ref = useRef(null);
  const state = useRef(null);
  const [playing, setPlaying] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const svg = ref.current;
    const width = () => svg.clientWidth;
    state.current ??= { hop: nextHop(Math.max(MARGIN, width() * 0.3), 1, width()), t: 0 };
    const s = state.current;
    draw(svg, s.hop, s.t);
    if (!playing) return;

    let frame = 0;
    let last;
    const tick = (now) => {
      s.t += Math.min((now - (last ?? now)) / 1000, 0.05);
      last = now;
      if (s.t >= s.hop.time) {
        s.t -= s.hop.time;
        s.hop = nextHop(s.hop.to, s.hop.dir, width());
      }
      draw(svg, s.hop, s.t);
      frame = requestAnimationFrame(tick);
    };
    // Only run while on screen. Updates can arrive batched, so use the latest.
    const observer = new IntersectionObserver((entries) => {
      cancelAnimationFrame(frame);
      last = undefined;
      if (entries.at(-1).isIntersecting) frame = requestAnimationFrame(tick);
    });
    observer.observe(svg);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [playing]);

  const label = playing ? 'Pause the dog' : 'Play with the dog';
  return (
    <button type="button" className="boop-dog" aria-label={label} title={label} onClick={() => setPlaying(!playing)}>
      <svg ref={ref} width="100%" height={HEIGHT} aria-hidden="true">
        <ellipse data-part="dog-shadow" className="shadow" rx="26" ry="3" />
        <ellipse data-part="ball-shadow" className="shadow" rx="8" ry="2" />
        <g data-part="dog">
          <path data-part="hind-far" className="leg far" d="M-14-16V-3h3" />
          <path data-part="hind-near" className="leg" d="M-14-16V-3h3" />
          <g data-part="torso">
            <path data-part="tail" className="tail" d="M-20-25q-9-3-8-13" />
            <path data-part="front-far" className="leg far" d="M12-17V-3h3" />
            <rect className="fur" x="-23" y="-31" width="43" height="18" rx="9" />
            <path data-part="front-near" className="leg" d="M12-17V-3h3" />
            <g data-part="head">
              <path className="fur" d="M8-24 11-39h12l-2 17z" />
              <circle className="fur" cx="20" cy="-38" r="10" />
              <rect className="cream" x="20" y="-38" width="15" height="9" rx="4.5" />
              <circle className="dark" cx="34.5" cy="-35.5" r="2.5" />
              <circle className="dark" cx="24" cy="-41" r="1.6" />
              <path data-part="ear" className="ear" d="M18-46q-10 0-10 15 8 1 11-11z" />
              <path className="collar" d="M9-28 20-23" />
            </g>
          </g>
        </g>
        <g data-part="ball">
          <circle className="ball" r={BALL} />
          <path className="seam" d="M-6-3Q0 1 6-3" />
        </g>
      </svg>
    </button>
  );
}
