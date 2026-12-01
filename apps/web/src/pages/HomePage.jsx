import { motion } from 'framer-motion';
import {
  ArrowDown, ArrowRight, ArrowUpRight, BatteryCharging, Compass, Fuel, Gauge, HeartHandshake,
  Landmark, Leaf, MapPin, Mountain, Route, Search, ShieldCheck, Sparkles, Waves, Wind, CircleDot, Wrench,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AnimatedSection from '../components/AnimatedSection.jsx';
import DestinationCard from '../components/DestinationCard.jsx';
import DestinationImage from '../components/DestinationImage.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import { destinationPreview, roadsideServices, travelCategories } from '../data/destinationPreview.js';

const categoryIcons = { Mountains: Mountain, Coast: Waves, Heritage: Landmark, Spiritual: Sparkles, Wildlife: Leaf, Adventure: Wind, Nature: Leaf, Culture: Compass };
const serviceIcons = { 'Tyre puncture': CircleDot, 'Battery trouble': BatteryCharging, 'Engine repair': Gauge, Towing: Route, 'Emergency fuel': Fuel, 'Vehicle servicing': Wrench };
const destinationBySlug = (slug) => destinationPreview.find((destination) => destination.slug === slug);
const featuredDestinationSlugs = ['srinagar', 'jaipur', 'old-goa', 'alappuzha', 'leh', 'varanasi', 'sohra', 'kutch'];
const howSteps = [
  { number: '01', icon: Compass, title: 'Find a feeling', copy: 'Start with a landscape, a story or a place you have always wanted to know.' },
  { number: '02', icon: MapPin, title: 'Follow your curiosity', copy: 'Open a guide for any of India’s 28 states or 8 Union Territories.' },
  { number: '03', icon: Route, title: 'Shape the journey', copy: 'Bring favourite places together in a trip plan as the planning tools arrive.' },
  { number: '04', icon: ShieldCheck, title: 'Travel with confidence', copy: 'Roadside assistance discovery is being prepared for a future phase.' },
];

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchValue, setSearchValue] = useState('');
  const navigate = useNavigate();
  const filteredDestinations = useMemo(() => {
    const matches = activeCategory === 'All'
      ? featuredDestinationSlugs.map(destinationBySlug).filter(Boolean)
      : destinationPreview.filter((destination) => destination.category === activeCategory || destination.experiences?.includes(activeCategory));
    return matches.slice(0, 4);
  }, [activeCategory]);

  function handleSearch(event) {
    event.preventDefault();
    navigate(`/explore${searchValue.trim() ? `?q=${encodeURIComponent(searchValue.trim())}` : ''}`);
  }

  return (
    <main className="home-page">
      <section className="hero hero--photo" aria-labelledby="hero-title">
        <DestinationImage src="https://images.unsplash.com/photo-1653101541311-316cb1d80119?auto=format&fit=crop&w=2200&q=88" alt="Turquoise Himalayan lake beneath dramatic peaks in Ladakh" className="hero__image" loading="eager" fetchPriority="high" />
        <div className="hero__scrim" /><div className="hero__grain" aria-hidden="true" />
        <motion.div className="hero__content" variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } } }} initial="hidden" animate="visible">
          <motion.p className="eyebrow eyebrow--light" variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0, transition: { duration: .55 } } }}><span className="eyebrow__line" />India, closer than you think</motion.p>
          <motion.h1 id="hero-title" variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: .75, ease: [0.22, 1, 0.36, 1] } } }}>
            India is not just a destination.<br /><em>It’s a thousand journeys</em><br />waiting to happen.
          </motion.h1>
          <motion.p className="hero__copy" variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0, transition: { duration: .6 } } }}>
            Discover places that stay with you, plan a route that feels like your own, and travel knowing support is part of the journey.
          </motion.p>
          <motion.div className="hero__actions" variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0, transition: { duration: .55 } } }}>
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: .98 }}><Link className="button button--saffron" to="/explore">Explore India <ArrowRight size={17} /></Link></motion.div>
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: .98 }}><Link className="button button--outline-light" to="/assistance"><ShieldCheck size={16} /> Find roadside assistance</Link></motion.div>
          </motion.div>
          <motion.form className="hero-search" onSubmit={handleSearch} variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { delay: .18 } } }}>
            <Search size={17} aria-hidden="true" /><label className="sr-only" htmlFor="hero-search">Search a place or travel experience</label>
            <input id="hero-search" value={searchValue} onChange={(event) => setSearchValue(event.target.value)} placeholder="Where would you like to go?" />
            <button type="submit" aria-label="Search destinations"><ArrowRight size={18} /></button>
          </motion.form>
        </motion.div>

        <motion.aside className="hero-note" initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .65, duration: .55 }}>
          <span className="hero-note__dot" /><div><span className="hero-note__label">A living canvas</span><strong>28 states · 8 territories</strong><span>One remarkable country</span></div>
        </motion.aside>
        <div className="hero__image-credit">Himalayan lake · <a href="https://unsplash.com/photos/a-large-body-of-water-surrounded-by-mountains-un-RJoVSNAg" target="_blank" rel="noreferrer">Unsplash</a></div>
        <a className="scroll-cue" href="#discover" aria-label="Scroll to discover India"><motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.7, repeat: Infinity, ease: 'easeInOut' }}><ArrowDown size={17} /></motion.span><span>Scroll to discover</span></a>
      </section>

      <section className="intro-band" aria-label="TravelBharat introduction">
        <AnimatedSection className="intro-band__inner" variant="fadeUp">
          <p className="eyebrow eyebrow--dark"><span className="eyebrow__line" />TravelBharat · A travel companion</p>
          <p className="intro-band__statement">From <em>somewhere new</em> to the feeling of finding your way home.</p>
          <p className="intro-band__support">Destination discovery and road-ready support, made to belong to the same journey.</p>
        </AnimatedSection>
      </section>

      <section className="discover-section section-pad" id="discover">
        <AnimatedSection className="section-container" variant="fadeUp">
          <SectionTitle index="01 / DISCOVER" kicker="A guide to India" title="Every State Has" accent="a Story." copy="Find a region that calls to you, then explore its celebrated places, heritage, food, nature and travel seasons." />
          <div className="filter-row" role="group" aria-label="Filter destinations by travel experience">
            {['All', 'Mountains', 'Heritage', 'Coast', 'Nature', 'Spiritual', 'Desert'].map((category) => <motion.button key={category} className={`filter-chip${activeCategory === category ? ' is-active' : ''}`} type="button" aria-pressed={activeCategory === category} onClick={() => setActiveCategory(category)} whileTap={{ scale: .96 }}>{category === 'All' ? 'All journeys' : category}</motion.button>)}
            <Link className="inline-link filter-row__more" to="/explore">View all 36 guides <ArrowUpRight size={15} /></Link>
          </div>
          {filteredDestinations.length ? <motion.div className="destination-grid destination-grid--home" layout>{filteredDestinations.map((destination, index) => <DestinationCard key={destination.slug} destination={destination} index={index} variant={index === 0 ? 'feature' : 'grid'} />)}</motion.div> : (
            <div className="empty-state"><Compass size={24} /><h3>No places in this category yet.</h3><p>Choose another travel experience to keep exploring.</p><Link className="inline-link" to="/explore">Browse all regions <ArrowRight size={15} /></Link></div>
          )}
          <div className="preview-disclaimer"><Sparkles size={14} /><span>Travel notes are researched from official tourism references. Confirm current access and seasonal conditions before travelling.</span></div>
        </AnimatedSection>
      </section>

      <section className="states-section" aria-labelledby="states-title">
        <div className="states-section__image-wrap"><DestinationImage src={destinationBySlug('sohra').image} alt={destinationBySlug('sohra').imageAlt} className="states-section__image" /></div>
        <div className="states-section__content"><AnimatedSection variant="slideLeft">
          <p className="eyebrow eyebrow--light"><span className="eyebrow__line" />One country, many worlds</p>
          <h2 id="states-title">A different India<br /><em>around every turn.</em></h2>
          <p>From the high Himalaya to the edge of the sea, every region carries its own landscapes, languages and ways of welcoming you.</p>
          <div className="states-facts"><div><strong>28</strong><span>States</span></div><i /><div><strong>08</strong><span>Union territories</span></div></div>
          <Link className="button button--light-outline" to="/explore">Explore states & territories <ArrowRight size={16} /></Link>
        </AnimatedSection></div>
        <span className="states-section__caption">SOHRA · MEGHALAYA</span>
      </section>

      <section className="experience-section section-pad"><AnimatedSection className="section-container" variant="fadeUp">
        <SectionTitle index="02 / FIND YOUR FEELING" kicker="Travel has many textures" title="What calls" accent="to you?" copy="A place can be a feeling before it becomes a pin on the map. Start with what moves you." />
        <div className="experience-grid">{travelCategories.map((category, index) => {
          const Icon = categoryIcons[category.name] || Compass;
          return <motion.button key={category.name} className="experience-tile" type="button" onClick={() => navigate(`/explore?experience=${encodeURIComponent(category.name)}`)} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .5, delay: index * .04 }} whileHover={{ y: -4 }} whileTap={{ scale: .985 }}>
            <DestinationImage src={category.image} alt="" className="experience-tile__image" /><span className="experience-tile__shade" /><span className="experience-tile__icon"><Icon size={19} strokeWidth={1.7} aria-hidden="true" /></span><span className="experience-tile__text"><strong>{category.name}</strong><small>{category.note}</small></span><ArrowUpRight className="experience-tile__arrow" size={17} aria-hidden="true" />
          </motion.button>;
        })}</div>
      </AnimatedSection></section>

      <section className="roadside-section section-pad" id="roadside">
        <div className="section-container roadside-section__inner">
          <AnimatedSection className="roadside-copy" variant="slideRight">
            <p className="eyebrow eyebrow--dark"><span className="eyebrow__line" />Roadside assistance · Coming in a future phase</p>
            <h2>Every journey<br />deserves a <em>safe return.</em></h2>
            <p className="roadside-copy__body">A flat tyre or a warning light should not leave you feeling alone. TravelBharat is preparing a way to discover local vehicle assistance when the unexpected happens.</p>
            <Link className="button button--navy" to="/assistance">How roadside help will work <ArrowRight size={16} /></Link>
            <p className="honesty-note"><ShieldCheck size={15} />Mechanic search is not active yet. No location is collected on this page.</p>
          </AnimatedSection>
          <AnimatedSection className="roadside-visual" variant="scaleIn">
            <div className="roadside-visual__map" aria-hidden="true">
              <svg viewBox="0 0 560 440" fill="none"><path d="M41 371C114 321 106 255 180 252C254 248 250 323 322 291C394 260 335 195 401 166C452 144 482 131 520 60" stroke="rgba(16,42,67,.12)" strokeWidth="74" strokeLinecap="round" /><path d="M41 371C114 321 106 255 180 252C254 248 250 323 322 291C394 260 335 195 401 166C452 144 482 131 520 60" stroke="#FAF8F3" strokeWidth="3" strokeDasharray="4 10" strokeLinecap="round" /><path d="M41 371C114 321 106 255 180 252C254 248 250 323 322 291C394 260 335 195 401 166C452 144 482 131 520 60" stroke="#16865D" strokeWidth="1.5" strokeDasharray="2 9" strokeLinecap="round" /></svg>
              <span className="roadside-visual__pin roadside-visual__pin--one"><MapPin size={21} /></span><span className="roadside-visual__pin roadside-visual__pin--two"><MapPin size={21} /></span>
              <span className="roadside-visual__label roadside-visual__label--one">Your route</span><span className="roadside-visual__label roadside-visual__label--two">Local help</span>
              <div className="roadside-visual__card"><div className="roadside-visual__card-icon"><HeartHandshake size={20} /></div><span><strong>Support for the road ahead</strong><small>Discovery experience in development</small></span><span className="roadside-visual__status">IN PREPARATION</span></div>
            </div>
          </AnimatedSection>
        </div>
        <div className="section-container service-list" aria-label="Roadside service categories planned for the platform">{roadsideServices.map(({ name }) => { const Icon = serviceIcons[name]; return <span key={name}><Icon size={17} aria-hidden="true" />{name}</span>; })}</div>
      </section>

      <section className="process-section section-pad" id="how-it-works"><AnimatedSection className="section-container" variant="fadeUp">
        <SectionTitle index="03 / THE JOURNEY" kicker="From first thought to the open road" title="A good journey" accent="starts here." copy="TravelBharat brings discovery, trip planning and practical road support into one considered experience." />
        <motion.div className="process-grid" variants={{ hidden: {}, visible: { transition: { staggerChildren: .1 } } }} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .16 }}>{howSteps.map(({ number, icon: Icon, title, copy }) => <motion.article key={number} className="process-step" variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0, transition: { duration: .48 } } }}><span className="process-step__number">{number}</span><span className="process-step__icon"><Icon size={22} strokeWidth={1.6} /></span><h3>{title}</h3><p>{copy}</p><span className="process-step__line" /></motion.article>)}</motion.div>
      </AnimatedSection></section>

      <section className="planner-promo">
        <div className="planner-promo__photo"><DestinationImage src={destinationBySlug('alappuzha').image} alt={destinationBySlug('alappuzha').imageAlt} className="planner-promo__image" /><span className="planner-promo__photo-label">A JOURNEY TAKES SHAPE</span></div>
        <AnimatedSection className="planner-promo__content" variant="slideLeft">
          <p className="eyebrow eyebrow--dark"><span className="eyebrow__line" />A personal map, made by you</p><h2>Your next adventure<br /><em>starts here.</em></h2>
          <p>Bring the places you love into one thoughtful plan. A day-wise itinerary and trip budget tools are on the way.</p>
          <ul><li><span>01</span>Plan a journey</li><li><span>02</span>Add the places that matter</li><li><span>03</span>Shape days and budgets</li></ul>
          <Link className="button button--navy" to="/plan-trip">Meet the trip planner <ArrowRight size={16} /></Link><small className="planner-promo__note">Trip planning tools are not active yet.</small>
        </AnimatedSection>
      </section>

      <section className="trust-section section-pad"><AnimatedSection className="section-container" variant="fadeUp">
        <SectionTitle index="04 / TRAVEL WITH CONFIDENCE" kicker="Built around the whole journey" title="Made for the way" accent="you travel." />
        <div className="trust-grid">
          <article><span className="trust-grid__icon"><Compass size={20} /></span><h3>India, in all its variety</h3><p>Explore a searchable directory spanning 28 states and 8 union territories.</p></article>
          <article><span className="trust-grid__icon"><Route size={20} /></span><h3>Journeys with your name on them</h3><p>Personal trip planning is part of the platform roadmap.</p></article>
          <article><span className="trust-grid__icon"><Wrench size={20} /></span><h3>Local support, when it’s ready</h3><p>Mechanic discovery and service requests are being prepared for a future phase.</p></article>
          <article><span className="trust-grid__icon"><ShieldCheck size={20} /></span><h3>Clear about what’s available</h3><p>Tourism guides include sources; trip planning and roadside services remain separate upcoming features.</p></article>
        </div>
      </AnimatedSection></section>

      <section className="closing-band"><div className="closing-band__pattern" aria-hidden="true" /><AnimatedSection variant="fadeUp"><p className="eyebrow eyebrow--light"><span className="eyebrow__line" />A country is waiting</p><h2>Take the road<br /><em>that feels like yours.</em></h2><Link className="button button--saffron" to="/explore">Start exploring <ArrowRight size={17} /></Link></AnimatedSection></section>
    </main>
  );
}
