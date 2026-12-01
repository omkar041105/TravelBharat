import api from './api.js';

export async function getStates(params = {}) {
  const { data } = await api.get('/states', { params });
  return data;
}

export async function getState(slug) {
  const { data } = await api.get(`/states/${encodeURIComponent(slug)}`);
  return data;
}

export async function getDestinations(params = {}) {
  const { data } = await api.get('/destinations', { params });
  return data;
}

export async function getDestination(slug) {
  const { data } = await api.get(`/destinations/${encodeURIComponent(slug)}`);
  return data;
}
