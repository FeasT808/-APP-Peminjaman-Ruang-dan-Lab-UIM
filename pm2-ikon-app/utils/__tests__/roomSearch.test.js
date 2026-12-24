import { matchesRoomSearch } from '../roomSearch';

describe('pencarian ruang', () => {
  const rooms = [
    { nama: 'Laboratorium Komputer', kampus: 'Kampus 1 Sekar Kemuning' },
    { nama: 'Laboratorium Komputer', kampus: 'Kampus 2 Maja Asem' },
  ];

  test('mencocokkan nama ruang dan kampus untuk membedakan nama yang sama', () => {
    expect(matchesRoomSearch(rooms[0], 'laboratorium komputer sekar')).toBe(
      true,
    );
    expect(matchesRoomSearch(rooms[1], 'laboratorium komputer sekar')).toBe(
      false,
    );
  });

  test('mencocokkan nama tanpa membedakan huruf besar dan kecil', () => {
    expect(matchesRoomSearch(rooms[0], 'LABORATORIUM')).toBe(true);
  });

  test('menampilkan semua ruang saat pencarian kosong', () => {
    expect(rooms.filter((room) => matchesRoomSearch(room, '  '))).toEqual(
      rooms,
    );
  });
});
