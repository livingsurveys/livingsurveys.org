import { home } from '../../collection.mjs';

export const collection = home;
export const subject = home + '/sqpe';

// The subject preview has its own file layout. Only the collection URLs are
// canonical, including in machine-readable data and downloadable citations.
export function publicUrl(path) {
  if (path === '/') return subject + '/overview/';
  if (path === '/survey/') return subject + '/';
  return subject + path;
}
