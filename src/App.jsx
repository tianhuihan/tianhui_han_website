import { useEffect } from 'react';
import { BrowserRouter, Link, Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { BASE, LINKS, PROJECTS, PUBLICATIONS, ROUTES } from './data';
import Home from './pages/Home';
import FoldToFunction from './pages/FoldToFunction';
import InteractiveOrigamiDesign from './pages/InteractiveOrigamiDesign';
import PlaceholderPage from './pages/PlaceholderPage';
import NotFound from './pages/NotFound';

// npm run build
// npm run deploy

// Finished project pages. Anything not listed here shows the placeholder.
const PAGES = {
  'fold-to-function': FoldToFunction,
  'interactive-origami-design': InteractiveOrigamiDesign,
};

function ProjectPage() {
  const { slug } = useParams();
  const item = [...PUBLICATIONS, ...PROJECTS].find((p) => p.slug === slug);
  if (!item) return <NotFound />;
  const Page = PAGES[slug] ?? PlaceholderPage;
  return <Page item={item} />;
}

// Set the tab title and scroll position on navigation.
function RouteEffects() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const path = pathname.replace(/^\/|\/$/g, '');
    document.title = ROUTES.find((r) => r.path === path)?.title ?? 'Page not found';
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function App() {
  return (
    <BrowserRouter basename={BASE.slice(0, -1)}>
      <header className="site-header wrap">
        <Link to="/" className="site-name">Tianhui Han</Link>
        <nav aria-label="Main">
          <Link to="/#publications">Publications</Link>
          <Link to="/#projects">Projects</Link>
          <Link to="/#experience">Experience</Link>
          <a href={LINKS.cv}>CV</a>
        </nav>
      </header>
      <main className="wrap">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Navigate to="/#projects" replace />} />
          <Route path="/projects/:slug" element={<ProjectPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="site-footer wrap">
        <span>Tianhui (Tiffany) Han</span>
        <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
      </footer>
      <RouteEffects />
    </BrowserRouter>
  );
}

export default App;
