import { getRoomTypeIcon } from '../roomTypes';

describe('ikon tipe ruangan', () => {
  test.each([
    ['kelas', 'chalkboard'],
    ['lab', 'flask'],
    ['aula', 'building'],
  ])('memilih ikon untuk tipe %s', (type, icon) => {
    expect(getRoomTypeIcon(type)).toBe(icon);
  });

  test('mempertahankan ikon pintu sebagai fallback untuk tipe yang tidak dikenal', () => {
    expect(getRoomTypeIcon('lainnya')).toBe('door-open');
  });
});
