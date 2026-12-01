import { ApiError } from '../utils/apiError.js';

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function paginationMeta(page, limit, total) {
  return { page, limit, total, totalPages: Math.ceil(total / limit) };
}

function buildSearch(query, fields) {
  if (!query) return null;
  const regex = new RegExp(escapeRegex(query), 'i');
  return { $or: fields.map((field) => ({ [field]: regex })) };
}

function combineFilters(...filters) {
  const values = filters.filter(Boolean);
  return values.length > 1 ? { $and: values } : values[0] ?? {};
}

export function createTourismService({ State, Destination }) {
  return {
    async listStates({ page, limit, q, type }) {
      const filter = combineFilters(
        { isPublished: true },
        type ? { type } : null,
        buildSearch(q, ['name', 'capital', 'introduction', 'overview']),
      );
      const skip = (page - 1) * limit;
      const [data, total] = await Promise.all([
        State.find(filter).select('-__v').sort({ name: 1 }).skip(skip).limit(limit).lean(),
        State.countDocuments(filter),
      ]);
      return { data, pagination: paginationMeta(page, limit, total) };
    },

    async getStateBySlug(slug) {
      const state = await State.findOne({ slug, isPublished: true }).select('-__v').lean();
      if (!state) return null;
      const destinations = await Destination.find({ stateId: state._id, isPublished: true })
        .select('-__v')
        .sort({ name: 1 })
        .lean();
      return { ...state, destinations };
    },

    async listDestinations({ page, limit, q, state: stateSlug, category }) {
      let stateFilter = null;
      if (stateSlug) {
        const state = await State.findOne({ slug: stateSlug, isPublished: true }).select('_id').lean();
        if (!state) return { data: [], pagination: paginationMeta(page, limit, 0) };
        stateFilter = { stateId: state._id };
      }
      const filter = combineFilters(
        { isPublished: true },
        stateFilter,
        category ? { category } : null,
        buildSearch(q, ['name', 'description', 'location', 'attractions']),
      );
      const skip = (page - 1) * limit;
      const [data, total] = await Promise.all([
        Destination.find(filter).select('-__v').populate({ path: 'stateId', select: 'name slug type capital' }).sort({ name: 1 }).skip(skip).limit(limit).lean(),
        Destination.countDocuments(filter),
      ]);
      return { data, pagination: paginationMeta(page, limit, total) };
    },

    async getDestinationBySlug(slug) {
      const destination = await Destination.findOne({ slug, isPublished: true })
        .select('-__v')
        .populate({ path: 'stateId', select: 'name slug type capital' })
        .lean();
      return destination ?? null;
    },
  };
}

export function assertDatabaseReady(isReady) {
  if (!isReady()) throw new ApiError(503, 'Tourism data is temporarily unavailable until the database is connected.', 'DATABASE_UNAVAILABLE');
}
