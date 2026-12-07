import type { Podcast } from '../navigation/types';

export const PODCASTS_URL =
  'https://itunes.apple.com/search?limit=25&term=science&entity=podcast';

// Downloads the podcast list from the iTunes Search API
export async function fetchPodcasts(): Promise<Podcast[]> {
  const response = await fetch(PODCASTS_URL);
  // fetch only rejects on network errors, so check the HTTP status ourselves
  if (!response.ok) {
    throw new Error('HTTP ' + response.status);
  }
  const json = await response.json();
  // The API returns { resultCount, results: [...] }
  return json.results;
}
