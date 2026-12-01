import { motion } from 'framer-motion';
import { ArrowRight, Compass, Search, SlidersHorizontal, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import AnimatedSection from '../components/AnimatedSection.jsx';
import DestinationCard from '../components/DestinationCard.jsx';
import RegionCard from '../components/RegionCard.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import { destinationPreview, indianRegions } from '../data/destinationPreview.js';

const experiences = ['All experiences', 'Mountains', 'Coast', 'Heritage', 'Spiritual', 'Nature', 'Adventure', 'Desert', 'Culture', 'Wildlife'];

export default function ExplorePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [experience, setExperience] = useState(searchParams.get('experience') || 'All experiences');
  const [regionType, setRegionType] = useState(searchParams.get('type') || 'all');
  const normalizedQuery = query.trim().toLowerCase();
  const regionList = useMemo(() => {
    if (regionType === 'states') return indianRegions.states;
    if (regionType === 'territories') return indianRegions.unionTerritories;
    return [...indianRegions.states, ...indianRegions.unionTerritories];
  }, [regionType]);

  const matchedRegions = useMemo(() => regionList.filter((region) => {
    if (!normalizedQuery) return true;
    const regionText = [region.name, region.capital, region.introduction, region.overview, ...region.destinations.map((item) => item.name)].join(' ').toLowerCase();
    return regionText.includes(normalizedQuery);
  }), [regionList, normalizedQuery]);

  const matchedDestinations = useMemo(() => destinationPreview.filter((destination) => {
    const matchesExperience = experience === 'All experiences' || destination.category === experience;
    const matchesQuery = !normalizedQuery || [destination.name, destination.state, destination.category, destination.location, destination.description, ...destination.attractions].join(' ').toLowerCase().includes(normalizedQuery);
    const regionMatches = regionList.some((region) => region.slug === destination.regionSlug);
    return matchesExperience && matchesQuery && regionMatches;
  }), [experience, normalizedQuery, regionList]);

  function updateQuery(value) {
    setQuery(value);
    const next = new URLSearchParams(searchParams);
    if (value.trim()) next.set('q', value.trim());
    else next.delete('q');
    setSearchParams(next, { replace: true });
  }

  function selectRegionType(type) {
    setRegionType(type);
    const next = new URLSearchParams(searchParams);
    if (type === 'all') next.delete('type');
    else next.set('type', type);
    setSearchParams(next, { replace: true });
  }

  function resetFilters() {
    setQuery(''); setExperience('All experiences'); setRegionType('all'); setSearchParams({}, { replace: true });
  }

  const hasActiveFilter = Boolean(normalizedQuery) || experience !== 'All experiences';

  return (
    <main className="explore-page">
      <section className="page-hero page-hero--explore">
        <div className="page-hero__texture" />
        <AnimatedSection className="page-hero__content" variant="fadeUp">
          <p className="eyebrow eyebrow--light"><span className="eyebrow__line" />An atlas of India</p>
          <h1>Every State Has<br /><em>a Story.</em></h1>
          <p>Explore researched travel notes across every state and Union Territory, then follow the places that speak to you.</p>
          <div className="page-hero__meta"><span>28 states</span><i /><span>8 union territories</span><i /><span>One remarkable India</span></div>
        </AnimatedSection>
        <span className="page-hero__index">01—28 / 08</span>
      </section>

      <section className="explore-catalog section-pad">
        <div className="section-container">
          <AnimatedSection variant="fadeUp">
            <SectionTitle kicker="Find your next somewhere" title="A place for" accent="every kind of curious." copy="Search by state, destination, attraction or experience. Every region opens a dedicated guide with places, culture, seasons and practical tips." />
          </AnimatedSection>

          <div className="explore-controls">
            <label className="explore-search"><Search size={18} aria-hidden="true" /><span className="sr-only">Search states and destinations</span><input value={query} onChange={(event) => updateQuery(event.target.value)} placeholder="Search states, places or attractions" /><span className="explore-search__hint">{matchedRegions.length} regions</span></label>
            <div className="region-switch" role="group" aria-label="Choose state or territory"><SlidersHorizontal size={15} /><button type="button" className={regionType === 'all' ? 'is-active' : ''} aria-pressed={regionType === 'all'} onClick={() => selectRegionType('all')}>All India</button><button type="button" className={regionType === 'states' ? 'is-active' : ''} aria-pressed={regionType === 'states'} onClick={() => selectRegionType('states')}>States</button><button type="button" className={regionType === 'territories' ? 'is-active' : ''} aria-pressed={regionType === 'territories'} onClick={() => selectRegionType('territories')}>Territories</button></div>
          </div>

          <div className="experience-filters" role="group" aria-label="Filter destinations by experience">
            {experiences.map((item) => <button key={item} className={`filter-chip${experience === item ? ' is-active' : ''}`} type="button" aria-pressed={experience === item} onClick={() => setExperience(item)}>{item}</button>)}
          </div>

          {matchedRegions.length > 0 ? (
            <section className="region-results" aria-labelledby="region-results-title">
              <div className="region-results__heading"><div><p className="eyebrow eyebrow--dark"><span className="eyebrow__line" />Browse the map of India</p><h2 id="region-results-title">{regionType === 'states' ? 'The 28 states' : regionType === 'territories' ? 'The 8 Union Territories' : 'All 36 regions'}</h2></div><span>{matchedRegions.length} {matchedRegions.length === 1 ? 'region' : 'regions'}</span></div>
              <div className="region-card-grid">{matchedRegions.map((region, index) => <RegionCard key={region.slug} region={region} index={index} />)}</div>
            </section>
          ) : null}

          {hasActiveFilter && matchedDestinations.length > 0 ? (
            <section className="destination-results" aria-labelledby="destination-results-title">
              <div className="region-results__heading"><div><p className="eyebrow eyebrow--dark"><span className="eyebrow__line" />Journeys worth following</p><h2 id="destination-results-title">Destination matches</h2></div><span>{matchedDestinations.length} places</span></div>
              <div className="destination-grid destination-grid--catalog">{matchedDestinations.map((destination, index) => <DestinationCard key={destination.slug} destination={destination} index={index} variant="grid" />)}</div>
            </section>
          ) : null}

          {matchedRegions.length === 0 && matchedDestinations.length === 0 ? (
            <motion.div className="empty-state empty-state--catalog" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <span className="empty-state__icon"><Compass size={25} /></span>
              <p className="eyebrow eyebrow--dark"><span className="eyebrow__line" />Keep exploring</p>
              <h2>No regions or places match those filters.</h2>
              <p>Try another search or clear the selected experience.</p>
              <button className="button button--navy" type="button" onClick={resetFilters}><X size={15} /> Clear filters</button>
            </motion.div>
          ) : null}
        </div>
      </section>

      <section className="explore-cta"><div className="section-container explore-cta__inner"><div><p className="eyebrow eyebrow--light"><span className="eyebrow__line" />The road has room for more</p><h2>Keep following<br /><em>what moves you.</em></h2></div><Link className="button button--saffron" to="/plan-trip">See the trip planner <ArrowRight size={16} /></Link></div></section>
    </main>
  );
}
