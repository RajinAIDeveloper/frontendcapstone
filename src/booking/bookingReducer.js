import { fetchAPI } from "../api/api.js";

export function initializeTimes(initialIsoDate) {
  return fetchAPI(initialIsoDate);
}

export function timesReducer(state, action) {
  if (action?.type === "dateChanged") {
    return fetchAPI(action.isoDate);
  }
  return state;
}

