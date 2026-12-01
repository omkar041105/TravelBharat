import { destinationCatalog, indianRegions, tourismRegions } from './tourismCatalog.js';

// Compatibility exports for existing home and destination components.
// Region and destination records have a single source in tourismCatalog.js.
export const destinationPreview = destinationCatalog;
export { indianRegions, tourismRegions };

const firstByCategory = (category) => destinationCatalog.find((destination) => destination.category === category);

export const travelCategories = [
  { name: 'Mountains', note: 'High roads & quiet valleys', image: firstByCategory('Mountains')?.image, icon: 'mountain' },
  { name: 'Coast', note: 'Salt air & open water', image: firstByCategory('Coast')?.image, icon: 'waves' },
  { name: 'Heritage', note: 'Stories in stone', image: firstByCategory('Heritage')?.image, icon: 'landmark' },
  { name: 'Spiritual', note: 'Places to pause', image: firstByCategory('Spiritual')?.image, icon: 'sparkles' },
  { name: 'Wildlife', note: 'Into the living wild', image: firstByCategory('Wildlife')?.image, icon: 'binoculars' },
  { name: 'Adventure', note: 'Take the high road', image: firstByCategory('Adventure')?.image, icon: 'compass' },
  { name: 'Nature', note: 'Waterfalls & green worlds', image: firstByCategory('Nature')?.image, icon: 'leaf' },
  { name: 'Culture', note: 'Made of many voices', image: firstByCategory('Culture')?.image, icon: 'palette' },
  { name: 'Desert', note: 'Wide skies & salt plains', image: firstByCategory('Desert')?.image, icon: 'sun' },
];

export const roadsideServices = [
  { name: 'Tyre puncture', icon: 'wheel' },
  { name: 'Battery trouble', icon: 'battery' },
  { name: 'Engine repair', icon: 'engine' },
  { name: 'Towing', icon: 'tow' },
  { name: 'Emergency fuel', icon: 'fuel' },
  { name: 'Vehicle servicing', icon: 'service' },
];
