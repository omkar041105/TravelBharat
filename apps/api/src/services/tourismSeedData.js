import { destinationCatalog, tourismRegions } from '../../../web/src/data/tourismCatalog.js';

export function buildTourismSeedPayload() {
  const states = tourismRegions.map((region) => ({
    name: region.name,
    slug: region.slug,
    type: region.type,
    capital: region.capital,
    introduction: region.introduction,
    overview: region.overview,
    heroImage: region.heroImage,
    bestTimeToVisit: region.bestTimeToVisit,
    food: region.localFood,
    culture: region.cultureAndTraditions,
    travelTips: region.travelTips,
    historicalAttractions: region.historicalAttractions,
    naturalAttractions: region.naturalAttractions,
    religiousAttractions: region.religiousAttractions,
    popularActivities: region.popularActivities,
    isPublished: true,
  }));

  const regionBySlug = new Map(tourismRegions.map((region) => [region.slug, region]));
  const destinations = destinationCatalog.map((destination) => {
    const region = regionBySlug.get(destination.regionSlug);
    return {
      name: destination.name,
      slug: destination.slug,
      stateSlug: region.slug,
      description: destination.description,
      category: destination.category,
      location: destination.location,
      images: [{ src: destination.image, alt: destination.imageAlt, sourcePage: destination.photoSource }],
      bestTimeToVisit: destination.bestTime,
      attractions: destination.attractions,
      activities: [],
      travelTips: [],
      isPublished: true,
    };
  });

  return { states, destinations };
}
