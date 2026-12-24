export function matchesRoomSearch(room, query) {
  const terms = query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);
  const searchableText = `${room.nama} ${room.kampus}`.toLowerCase();

  return terms.every((term) => searchableText.includes(term));
}
