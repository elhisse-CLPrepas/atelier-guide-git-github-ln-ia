export const viewRoutes = { library: '', axes: 'axes', bookmarks: 'signets', notebook: 'carnet' };
export function readRoute(hash) {
  const route = hash.replace(/^#/, '');
  const id = route.match(/^lire\/([a-z0-9-]+)$/)?.[1];
  return id ? {view:'reader',id} : {view:Object.keys(viewRoutes).find(key=>viewRoutes[key]===route)||'library',id:null};
}
