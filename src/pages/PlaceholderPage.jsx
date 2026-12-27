import { Link } from 'react-router-dom';
import { Authors, Thumb } from '../components';

export default function PlaceholderPage({ item }) {
  return (
    <section className="project-head">
      <h1>{item.title}</h1>
      {item.authors && <Authors names={item.authors} />}
      <p className="venue">{item.venue ?? item.date}</p>
      {item.team && <p className="fine">{item.team}</p>}
      {item.links.length > 0 && (
        <p className="buttons">{item.links.map((l) => <a key={l.label} href={l.href}>{l.label}</a>)}</p>
      )}
      <p className="lede">{item.summary}</p>
      {item.thumb && (
        <figure className="preview">
          <Thumb item={item} />
          {item.thumbNote && <figcaption>{item.thumbNote}</figcaption>}
        </figure>
      )}
      <p className="notice">The full project page is coming soon. <Link to="/">Back to all work</Link></p>
    </section>
  );
}
