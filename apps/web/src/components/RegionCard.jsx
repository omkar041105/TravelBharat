import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import DestinationImage from './DestinationImage.jsx';

export default function RegionCard({ region, index = 0 }) {
  return (
    <motion.article
      className="region-card"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay: Math.min(index % 6 * 0.045, 0.22) }}
      whileHover={{ y: -4 }}
    >
      <Link to={`/states/${region.slug}`} className="region-card__link" aria-label={`Explore ${region.name}`}>
        <div className="region-card__image-wrap">
          <DestinationImage src={region.heroImage.src} alt={region.heroImage.alt} className="region-card__image" />
          <span className="region-card__type">{region.type === 'state' ? 'State' : 'Union territory'}</span>
          <span className="region-card__arrow"><ArrowUpRight size={17} aria-hidden="true" /></span>
        </div>
        <div className="region-card__copy">
          <h3>{region.name}</h3>
          <p className="region-card__capital"><MapPin size={12} aria-hidden="true" /> Capital: {region.capital}</p>
          <p>{region.introduction}</p>
          <span className="region-card__read">Explore the region <ArrowUpRight size={14} aria-hidden="true" /></span>
        </div>
      </Link>
    </motion.article>
  );
}
