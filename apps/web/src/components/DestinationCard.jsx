import { ArrowUpRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import DestinationImage from './DestinationImage.jsx';

export default function DestinationCard({ destination, index = 0, variant = 'grid' }) {
  return (
    <motion.article
      className={`destination-card destination-card--${variant}`}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.07, 0.35), ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -5 }}
    >
      <Link to={`/destinations/${destination.slug}`} className="destination-card__link" aria-label={`Explore ${destination.name}`}>
        <div className="destination-card__media">
          <DestinationImage src={destination.image} alt={destination.imageAlt} className="destination-card__image" />
          <span className="destination-card__index">{String(index + 1).padStart(2, '0')}</span>
          <span className="destination-card__image-credit" aria-label="Image source: Incredible India">Incredible India</span>
          <span className="destination-card__arrow"><ArrowUpRight size={18} aria-hidden="true" /></span>
          <div className="destination-card__overlay" />
          <div className="destination-card__caption">
            <span className="destination-card__eyebrow">{destination.eyebrow}</span>
            <h3>{destination.name}</h3>
            <span className="destination-card__place"><MapPin size={13} aria-hidden="true" /> {destination.state}</span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
