import { motion } from 'framer-motion';
import { ArrowRight, BatteryCharging, CircleDot, Fuel, Gauge, HeartHandshake, MapPin, ShieldCheck, Truck, Wrench } from 'lucide-react';
import { Link } from 'react-router-dom';
import AnimatedSection from '../components/AnimatedSection.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import { roadsideServices } from '../data/destinationPreview.js';

const icons = { 'Tyre puncture': CircleDot, 'Battery trouble': BatteryCharging, 'Engine repair': Gauge, Towing: Truck, 'Emergency fuel': Fuel, 'Vehicle servicing': Wrench };
const steps = [
  { number: '01', title: 'Share your location', copy: 'When discovery launches, you’ll choose whether to share your location or enter it manually.' },
  { number: '02', title: 'Find a service provider', copy: 'Explore nearby mechanics and their service capabilities in the future directory.' },
  { number: '03', title: 'Request roadside help', copy: 'Send a service request and follow its status from your account when booking is available.' },
];

export default function AssistancePage() {
  return (
    <main className="assistance-page">
      <section className="page-hero page-hero--assistance">
        <div className="page-hero__texture" />
        <AnimatedSection className="page-hero__content" variant="fadeUp">
          <p className="eyebrow eyebrow--light"><span className="eyebrow__line" />A little more peace of mind</p>
          <h1>Every journey<br />deserves a <em>safe return.</em></h1>
          <p>Roadside support is part of TravelBharat’s vision: a clearer way to find local vehicle assistance when the unexpected interrupts your plans.</p>
          <div className="coming-soon-pill"><span />Mechanic discovery · Coming in a future phase</div>
          <a className="page-hero__scroll" href="#how-it-works">See how it will work <ArrowRight size={15} /></a>
        </AnimatedSection>
        <div className="assistance-orbit" aria-hidden="true"><div className="assistance-orbit__circle assistance-orbit__circle--outer" /><div className="assistance-orbit__circle assistance-orbit__circle--inner" /><span className="assistance-orbit__center"><HeartHandshake size={33} /></span><span className="assistance-orbit__pin assistance-orbit__pin--one"><MapPin size={18} /></span><span className="assistance-orbit__pin assistance-orbit__pin--two"><MapPin size={16} /></span><span className="assistance-orbit__caption">SUPPORT FOR THE ROAD</span></div>
      </section>

      <section className="assistance-services section-pad"><div className="section-container"><AnimatedSection variant="fadeUp"><SectionTitle kicker="Help for the hiccups and the hard stops" title="The kind of help" accent="you may need." copy="A future service directory is being designed around common roadside needs. No providers or availability are being shown yet." /></AnimatedSection><div className="assistance-service-grid">{roadsideServices.map(({ name }) => { const Icon = icons[name]; return <motion.article key={name} className="assistance-service" initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} whileHover={{ y: -3 }}><span><Icon size={20} /></span><h3>{name}</h3><small>Planned service category</small></motion.article>; })}</div></div></section>

      <section className="assistance-process section-pad" id="how-it-works"><div className="section-container"><AnimatedSection variant="fadeUp"><SectionTitle index="01 / WHEN YOU NEED A HAND" kicker="A clear path to support" title="Help should be" accent="easy to find." copy="The planned flow keeps you in control of location sharing and makes each step clear." /></AnimatedSection><motion.div className="assistance-steps" variants={{ hidden: {}, visible: { transition: { staggerChildren: .1 } } }} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .18 }}>{steps.map((step) => <motion.article key={step.number} variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}><span className="assistance-steps__number">{step.number}</span><h3>{step.title}</h3><p>{step.copy}</p></motion.article>)}</motion.div></div></section>

      <section className="assistance-honesty"><div className="section-container assistance-honesty__inner"><ShieldCheck size={24} /><div><h2>Built on trust, from the first tap.</h2><p>Mechanic search, location sharing, availability and booking are not live in this phase. This page does not request or collect your location.</p></div><Link className="button button--light" to="/explore">Explore destinations <ArrowRight size={15} /></Link></div></section>
    </main>
  );
}
