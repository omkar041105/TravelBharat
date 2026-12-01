import { ArrowUpRight, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';
import ApiStatus from './ApiStatus.jsx';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__top">
        <div className="site-footer__brand-block">
          <Link className="brand brand--footer" to="/"><span className="brand__mark"><Compass size={19} aria-hidden="true" /></span><span className="brand__wordmark">travel<span>bharat</span></span></Link>
          <p>A travel companion for discovering India, planning meaningful journeys and finding support along the way.</p>
          <span className="footer-tagline">Discover India. Travel Freely. Get Help Anywhere.</span>
        </div>
        <div className="site-footer__column"><h2>Explore</h2><Link to="/explore">Destinations <ArrowUpRight size={12} /></Link><Link to="/explore?type=states">States & territories <ArrowUpRight size={12} /></Link><Link to="/plan-trip">Trip planner <ArrowUpRight size={12} /></Link></div>
        <div className="site-footer__column"><h2>On the road</h2><Link to="/assistance">Roadside assistance <ArrowUpRight size={12} /></Link><Link to="/assistance#how-it-works">How it works <ArrowUpRight size={12} /></Link><span className="footer-contact">Contact: coming soon</span></div>
      </div>
      <div className="site-footer__bottom"><span>© {new Date().getFullYear()} TravelBharat</span><span className="footer-preview-note">Tourism guide · Confirm current access and seasonal conditions</span><ApiStatus /><span>Made for the miles between the moments.</span></div>
    </footer>
  );
}
