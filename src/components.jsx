import { useEffect, useRef, useState } from 'react';
import { asset, LINKS } from './data';

// A silent looping clip that plays only while on screen, and shows controls
// instead of autoplaying for people who prefer reduced motion.
export function Loop({ video, poster, label, className }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.controls = true;
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) el.play().catch(() => {});
      else el.pause();
    }, { threshold: 0.2 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <video ref={ref} className={className} src={asset(video)} poster={asset(poster)}
      aria-label={label} muted loop playsInline preload="none" />
  );
}

const CREASES = [
  'M0 0 160 120M160 0 0 120M80 0V120M0 60H160',
  'M0 40 40 20 80 40 120 20 160 40M0 80 40 60 80 80 120 60 160 80M40 0V120M80 0V120M120 0V120',
  'M0 60 80 0 160 60 80 120ZM40 30 120 90M120 30 40 90M80 0V120',
];

export function Thumb({ item, index = 0 }) {
  const { thumb, title } = item;
  if (thumb?.video) return <Loop {...thumb} label={title} className="thumb" />;
  if (thumb?.image) return <img className="thumb" src={asset(thumb.image)} alt="" />;
  return (
    <div className="thumb thumb-empty">
      <svg viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <path d={CREASES[index % CREASES.length]} />
      </svg>
      <span>Thumbnail coming soon</span>
    </div>
  );
}

export function Authors({ names }) {
  return (
    <p className="authors">
      {names.map((name, i) => (
        <span key={name}>
          {i > 0 && ', '}
          {name.startsWith('Tianhui Han') ? <strong>{name}</strong> : name}
        </span>
      ))}
    </p>
  );
}

// 24x24 icon paths
const CONTACTS = [
  ['Email', `mailto:${LINKS.email}`, 'M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z'],
  ['Google Scholar', LINKS.scholar, 'M5.242 13.769 0 9.5 12 0l12 9.5-5.242 4.269C17.548 11.249 14.978 9.5 12 9.5c-2.977 0-5.548 1.748-6.758 4.269zM12 10a7 7 0 1 0 0 14 7 7 0 0 0 0-14z'],
  ['GitHub', LINKS.github, 'M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.5 11.5 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z'],
  ['LinkedIn', LINKS.linkedin, 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.128 2.062 2.062 0 0 1 0 4.128zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z'],
  ['CV', LINKS.cv, 'M6 1a2 2 0 0 0-2 2v18a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7l-6-6H6zm7 1.5L18.500 8H13V2.500zM7.500 12h9v1.600h-9V12zm0 4h9v1.600h-9V16z'],
];

export function ContactLinks() {
  return (
    <ul className="contacts">
      {CONTACTS.map(([label, href, path]) => (
        <li key={label}>
          <a href={href}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={path} fillRule="evenodd" /></svg>
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}

export function Figure({ src, width, height, alt, children, className }) {
  return (
    <figure className={className}>
      <img src={asset(src)} width={width} height={height} alt={alt} loading="lazy" />
      <figcaption>{children}</figcaption>
    </figure>
  );
}

export function Bibtex({ children }) {
  const [status, setStatus] = useState('Copy');
  const copy = () => navigator.clipboard.writeText(children)
    .then(() => setStatus('Copied'), () => setStatus('Copy failed'));
  return (
    <section id="bibtex">
      <div className="bibtex-head">
        <h2>BibTeX</h2>
        <button type="button" onClick={copy} aria-live="polite">{status}</button>
      </div>
      <pre>{children}</pre>
    </section>
  );
}
