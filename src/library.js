export const searchText = value => String(value).normalize('NFD').replace(/\p{M}/gu,'').toLocaleLowerCase('fr');

export function selectProductions(items, { axis = 'all', query = '', bookmarks = null, sort = 'editorial' } = {}) {
  const terms = searchText(query).trim().split(/\s+/).filter(Boolean);
  const result = items.filter(item => (axis === 'all' || item.axis === axis)
    && (!bookmarks || bookmarks.includes(item.id))
    && terms.every(term=>searchText(`${item.title} ${item.description} ${item.search}`).includes(term)));
  if (sort === 'title') result.sort((a,b)=>a.title.localeCompare(b.title,'fr'));
  if (sort === 'date') result.sort((a,b)=>b.date.localeCompare(a.date));
  return result;
}
