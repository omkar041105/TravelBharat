import { ArrowLeft, ArrowUpRight, CalendarDays, MapPin, Mountain } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import AnimatedSection from '../components/AnimatedSection.jsx';
import DestinationImage from '../components/DestinationImage.jsx';
import { destinationPreview, tourismRegions } from '../data/destinationPreview.js';

export default function DestinationPage() {
  const { slug } = useParams();
  const destination = destinationPreview.find((item) => item.slug === slug);
  const region = destination ? tourismRegions.find((item) => item.slug === destination.regionSlug) : null;

  if (!destination || !region) {
    return <main className="not-found-page"><div className="section-container"><p className="eyebrow eyebrow--dark"><span className="eyebrow__line" />Destination guide</p><h1>We couldn’t find<br /><em>that place.</em></h1><p>Search the India guide or open a state and territory to discover its destinations.</p><Link className="button button--navy" to="/explore"><ArrowLeft size={16} /> Back to Explore India</Link></div></main>;
  }

  return (
    <main className="destination-detail">
      <section className="destination-detail__hero">
        <DestinationImage src={destination.image} alt={destination.imageAlt} className="destination-detail__image" loading="eager" />
        <div className="destination-detail__scrim" />
        <div className="destination-detail__hero-copy">
          <Link to={`/states/${region.slug}`} className="back-link"><ArrowLeft size={15} /> {region.name} guide</Link>
          <p className="eyebrow eyebrow--light"><span className="eyebrow__line" />{destination.category} · {region.type === 'state' ? 'State guide' : 'Union Territory guide'}</p>
          <h1>{destination.name}</h1>
          <p className="destination-detail__location"><MapPin size={15} aria-hidden="true" /> {destination.location} · {region.name}</p>
        </div>
        <span className="destination-detail__credit">Image and research · <a href={destination.photoSource} target="_blank" rel="noreferrer">Incredible India <ArrowUpRight size={12} aria-hidden="true" /></a></span>
      </section>

      <section className="destination-detail__body section-pad">
        <div className="section-container destination-detail__columns">
          <AnimatedSection variant="slideRight" className="destination-detail__story">
            <p className="eyebrow eyebrow--dark"><span className="eyebrow__line" />A place to discover</p>
            <h2>Let the place<br /><em>set the pace.</em></h2>
            <p>{destination.description}</p>
            <div className="destination-detail__facts"><span><MapPin size={15} aria-hidden="true" /> {destination.location}</span><span><CalendarDays size={15} aria-hidden="true" /> Best time: {destination.bestTime}</span><span><Mountain size={15} aria-hidden="true" /> {destination.category}</span></div>
            <Link className="button button--navy" to={`/states/${region.slug}`}>Explore {region.name} <ArrowUpRight size={15} aria-hidden="true" /></Link>
          </AnimatedSection>
          <AnimatedSection variant="slideLeft" className="destination-detail__attractions">
            <p className="eyebrow eyebrow--dark"><span className="eyebrow__line" />Places to begin with</p>
            <h2>On your horizon</h2>
            <ul>{destination.attractions.map((attraction, index) => <li key={attraction}><span>0{index + 1}</span>{attraction}</li>)}</ul>
            <a className="destination-detail__source" href={region.sourcePage} target="_blank" rel="noreferrer">Official tourism reference <ArrowUpRight size={14} aria-hidden="true" /></a>
          </AnimatedSection>
        </div>
      </section>
    </main>
  );
}
