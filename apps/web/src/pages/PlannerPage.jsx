import { ArrowRight, CalendarDays, Coins, Map, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import AnimatedSection from '../components/AnimatedSection.jsx';
import { destinationPreview } from '../data/destinationPreview.js';
import DestinationImage from '../components/DestinationImage.jsx';

const plannerFeatures = [
  { icon: Map, title: 'Collect your places', copy: 'Bring the destinations you want to see into one plan.' },
  { icon: CalendarDays, title: 'Shape each day', copy: 'Arrange a journey into a day-wise itinerary.' },
  { icon: Coins, title: 'Keep a sense of budget', copy: 'Estimate the spend before the journey begins.' },
];

export default function PlannerPage() {
  const alappuzha = destinationPreview.find((destination) => destination.slug === 'alappuzha');
  return (
    <main className="planner-page">
      <section className="planner-hero"><DestinationImage src={alappuzha.image} alt={alappuzha.imageAlt} className="planner-hero__image" loading="eager" /><div className="planner-hero__shade" /><AnimatedSection className="planner-hero__content" variant="fadeUp"><p className="eyebrow eyebrow--light"><span className="eyebrow__line" />A journey, in your own order</p><span className="coming-soon-pill"><span />Trip planner · Coming soon</span><h1>Your next adventure<br /><em>starts here.</em></h1><p>Make room for the places, pauses and small detours that turn a route into a memory.</p><Link className="button button--saffron" to="/explore">Start with a destination <ArrowRight size={16} /></Link></AnimatedSection></section>
      <section className="planner-features section-pad"><div className="section-container"><AnimatedSection variant="fadeUp"><p className="eyebrow eyebrow--dark"><span className="eyebrow__line" />Your map, your moments</p><h2 className="planner-features__title">The small details<br /><em>make the big journey.</em></h2></AnimatedSection><div className="planner-feature-grid">{plannerFeatures.map(({ icon: Icon, title, copy }, index) => <AnimatedSection key={title} variant="fadeUp" delay={index * .06}><article><span><Icon size={21} /></span><h3>{title}</h3><p>{copy}</p></article></AnimatedSection>)}</div><div className="planner-coming-note"><Sparkles size={17} /><p><strong>The trip planner is not active yet.</strong> The regional guides are ready to browse while planning features are being built.</p><Link className="inline-link" to="/explore">Browse destinations <ArrowRight size={15} /></Link></div></div></section>
    </main>
  );
}
