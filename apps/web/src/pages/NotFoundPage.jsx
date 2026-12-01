import { ArrowLeft, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return <main className="not-found-page"><div className="section-container"><span className="not-found-page__icon"><Compass size={28} /></span><p className="eyebrow eyebrow--dark"><span className="eyebrow__line" />A little off route</p><h1>This page is<br /><em>not on the map.</em></h1><p>The address may have changed, or this story is still being written.</p><Link className="button button--navy" to="/"><ArrowLeft size={16} /> Return to TravelBharat</Link></div></main>;
}
