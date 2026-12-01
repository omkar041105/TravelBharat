import { ArrowLeft, ArrowUpRight, Landmark, Leaf, MapPin, Mountain, Utensils } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import AnimatedSection from '../components/AnimatedSection.jsx';
import DestinationCard from '../components/DestinationCard.jsx';
import DestinationImage from '../components/DestinationImage.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import { tourismRegions } from '../data/destinationPreview.js';

const guideSections = [
  { id: 'heritage', title: 'History & heritage', icon: Landmark, key: 'historicalAttractions' },
  { id: 'nature', title: 'Nature & outdoors', icon: Mountain, key: 'naturalAttractions' },
  { id: 'spiritual', title: 'Spiritual places', icon: Leaf, key: 'religiousAttractions' },
];

function HighlightSection({ id, title, icon: Icon, entries, index = 0 }) {
  return (
    <AnimatedSection as="article" id={id} className="state-highlight" variant="fadeUp" delay={index * 0.06}>
      <div className="state-highlight__icon"><Icon size={18} aria-hidden="true" /></div>
      <h3>{title}</h3>
      <ul>{entries.map((entry) => <li key={entry}>{entry}</li>)}</ul>
      <a href="#travel-tips" className="state-highlight__link">Plan this part <ArrowUpRight size={13} aria-hidden="true" /></a>
    </AnimatedSection>
  );
}

export default function StatePage() {
  const { slug } = useParams();
  const region = tourismRegions.find((item) => item.slug === slug);

  if (!region) {
    return <main className="not-found-page"><div className="section-container"><p className="eyebrow eyebrow--dark"><span className="eyebrow__line" />Region guide</p><h1>We couldn’t find<br /><em>that region.</em></h1><p>Choose one of the researched state and territory guides to keep exploring.</p><Link className="button button--navy" to="/explore"><ArrowLeft size={16} /> Back to Explore India</Link></div></main>;
  }

  return (
    <main className="state-detail">
      <section className="state-detail__hero">
        <DestinationImage src={region.heroImage.src} alt={region.heroImage.alt} className="state-detail__hero-image" loading="eager" />
        <div className="state-detail__hero-scrim" />
        <div className="state-detail__hero-copy">
          <Link to="/explore" className="back-link"><ArrowLeft size={15} /> All states & territories</Link>
          <p className="eyebrow eyebrow--light"><span className="eyebrow__line" />{region.type === 'state' ? 'A state of India' : 'A Union Territory of India'}</p>
          <h1>{region.name}</h1>
          <p className="state-detail__intro">{region.introduction}</p>
          <span className="state-detail__capital"><MapPin size={15} aria-hidden="true" /> Capital · {region.capital}</span>
        </div>
        <span className="state-detail__credit">Tourism reference · <a href={region.sourcePage} target="_blank" rel="noreferrer">Incredible India <ArrowUpRight size={12} aria-hidden="true" /></a></span>
      </section>

      <nav className="state-detail__jump" aria-label={`${region.name} guide sections`}>
        <div className="section-container">{[
          ['destinations', 'Places'], ['top-attractions', 'Top attractions'], ['heritage', 'Heritage'], ['nature', 'Nature'], ['spiritual', 'Spiritual'], ['food-culture', 'Food & culture'], ['best-time', 'Best time'], ['travel-tips', 'Travel tips'],
        ].map(([id, label]) => <a href={`#${id}`} key={id}>{label}</a>)}</div>
      </nav>

      <section className="state-detail__overview section-pad">
        <div className="section-container state-detail__overview-grid">
          <AnimatedSection className="state-detail__overview-copy" variant="slideRight">
            <p className="eyebrow eyebrow--dark"><span className="eyebrow__line" />Get to know the region</p>
            <h2>A journey with<br /><em>many horizons.</em></h2>
            <p>{region.overview}</p>
          </AnimatedSection>
          <AnimatedSection className="state-detail__overview-note" variant="slideLeft">
            <span className="state-detail__overview-index">01 / REGION NOTES</span>
            <p>{region.name} is best explored at a pace that leaves room for local journeys, changing weather and the character of each district.</p>
            <span className="state-detail__overview-capital">Capital: <strong>{region.capital}</strong></span>
          </AnimatedSection>
        </div>
      </section>

      <section className="state-detail__destinations section-pad" id="destinations">
        <div className="section-container">
          <AnimatedSection variant="fadeUp"><SectionTitle kicker={`Begin in ${region.name}`} title="Places worth" accent="taking the long way for." copy={`A small guide to notable places in ${region.name}. Open a place for its location, key sights and suggested season.`} /></AnimatedSection>
          <div className="destination-grid destination-grid--catalog">{region.famousDestinations.map((destination, index) => <DestinationCard key={destination.slug} destination={destination} index={index} variant="grid" />)}</div>
        </div>
      </section>

      <section className="state-detail__top section-pad" id="top-attractions">
        <div className="section-container">
          <AnimatedSection variant="fadeUp"><SectionTitle kicker="A few good first stops" title="The places that" accent="tell the story." copy="These landmarks bring together some of the best-known heritage, landscape and spiritual sites in the region." /></AnimatedSection>
          <div className="state-top-grid">{region.topAttractions.map((attraction, index) => {
            const destination = region.famousDestinations.find((item) => item.attractions.some((sight) => sight.toLowerCase() === attraction.toLowerCase()));
            const content = <><span className="state-top-card__index">0{index + 1}</span><span className="state-top-card__name">{attraction}</span><ArrowUpRight size={15} aria-hidden="true" /></>;
            return destination
              ? <Link className="state-top-card" key={attraction} to={`/destinations/${destination.slug}`}>{content}</Link>
              : <article className="state-top-card" key={attraction}>{content}</article>;
          })}</div>
        </div>
      </section>

      <section className="state-detail__highlights section-pad">
        <div className="section-container">
          <AnimatedSection variant="fadeUp"><SectionTitle kicker="More than one kind of journey" title="Stories in stone," accent="land and spirit." copy="A few meaningful starting points for seeing the region’s history, nature and spiritual traditions." /></AnimatedSection>
          <div className="state-highlight-grid">{guideSections.map((section, index) => <HighlightSection key={section.id} id={section.id} title={section.title} icon={section.icon} entries={region[section.key]} index={index} />)}</div>
        </div>
      </section>

      <section className="state-detail__food section-pad" id="food-culture">
        <div className="section-container state-detail__food-grid">
          <AnimatedSection className="state-detail__food-copy" variant="slideRight">
            <p className="eyebrow eyebrow--light"><span className="eyebrow__line" />Culture at the table</p>
            <h2>Meet the region<br /><em>one flavour at a time.</em></h2>
            <p>{region.cultureAndTraditions}</p>
            <div className="state-detail__food-list"><h3><Utensils size={16} aria-hidden="true" /> Local food to look for</h3><ul>{region.localFood.map((item) => <li key={item}>{item}</li>)}</ul></div>
          </AnimatedSection>
          <div className="state-detail__food-image-wrap"><DestinationImage src={region.destinations[0]?.image ?? region.heroImage.src} alt={region.destinations[0]?.imageAlt ?? region.heroImage.alt} className="state-detail__food-image" /></div>
        </div>
      </section>

      <section className="state-detail__season section-pad" id="best-time">
        <div className="section-container state-detail__season-grid">
          <AnimatedSection variant="fadeUp" className="state-detail__season-card"><p className="eyebrow eyebrow--dark"><span className="eyebrow__line" />When to go</p><h2>Find your<br /><em>season.</em></h2><p>{region.bestTimeToVisit}</p></AnimatedSection>
          <AnimatedSection variant="fadeUp" delay={0.08} className="state-detail__season-activities"><span className="state-detail__overview-index">THINGS TO EXPERIENCE</span><ul>{region.popularActivities.map((activity) => <li key={activity}>{activity}<ArrowUpRight size={14} aria-hidden="true" /></li>)}</ul></AnimatedSection>
        </div>
      </section>

      <section className="state-detail__tips section-pad" id="travel-tips">
        <div className="section-container state-detail__tips-grid">
          <AnimatedSection variant="fadeUp"><p className="eyebrow eyebrow--dark"><span className="eyebrow__line" />A little local wisdom</p><h2>Go prepared.<br /><em>Stay curious.</em></h2></AnimatedSection>
          <AnimatedSection variant="fadeUp" delay={0.08}><ul className="state-detail__tips-list">{region.travelTips.map((tip, index) => <li key={tip}><span>0{index + 1}</span>{tip}</li>)}</ul><p className="state-detail__disclaimer">Seasonal schedules, access rules and local conditions can change. Confirm details with official authorities before travel.</p><a className="state-detail__source" href={region.sourcePage} target="_blank" rel="noreferrer">Research reference: Incredible India <ArrowUpRight size={14} aria-hidden="true" /></a></AnimatedSection>
        </div>
      </section>
    </main>
  );
}
