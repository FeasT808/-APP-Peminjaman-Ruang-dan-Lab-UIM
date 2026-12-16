// services/__tests__/api.test.js
// Menguji lapisan layanan tanpa server sungguhan: fetch diganti
// dengan fungsi tiruan (mock) yang kita kendalikan sendiri.

import { createAgenda, getAgendas } from '../api';

// Konstanta ditiru agar tes tidak bergantung pada alamat IP asli
jest.mock('../../constants/api', () => ({
  API_URL: 'http://server-uji',
  TIMEOUT: 1000,
  DEMO_DELAY: 0,
}));

// Membuat objek respons palsu seperti hasil fetch
function respons(body, { ok = true, status = 200 } = {}) {
  return { ok, status, json: () => Promise.resolve(body) };
}

beforeEach(() => {
  global.fetch = jest.fn();
});

afterEach(() => {
  jest.useRealTimers();
});

describe('getAgendas', () => {
  test('memanggil endpoint yang benar dan mengembalikan data', async () => {
    const data = [{ id: '1', judul: 'Seminar' }];
    global.fetch.mockResolvedValue(respons(data));

    const hasil = await getAgendas();

    const [url] = global.fetch.mock.calls[0];
    expect(url).toBe('http://server-uji/agendas?_sort=tanggal');
    expect(hasil).toEqual(data);
  });

  test('status 404 menjadi error yang membawa kode status', async () => {
    global.fetch.mockResolvedValue(respons({}, { ok: false, status: 404 }));

    await expect(getAgendas()).rejects.toMatchObject({ status: 404 });
  });

  test('status 500 menjadi error dengan kode 500', async () => {
    global.fetch.mockResolvedValue(respons({}, { ok: false, status: 500 }));

    await expect(getAgendas()).rejects.toMatchObject({ status: 500 });
  });

  test('server tidak terjangkau melempar TypeError', async () => {
    global.fetch.mockRejectedValue(new TypeError('Network request failed'));

    await expect(getAgendas()).rejects.toBeInstanceOf(TypeError);
  });

  test('request yang melewati TIMEOUT dibatalkan', async () => {
    jest.useFakeTimers();
    // fetch tiruan yang tidak pernah selesai, kecuali dibatalkan
    global.fetch.mockImplementation(
      (url, { signal }) =>
        new Promise((resolve, reject) => {
          signal.addEventListener('abort', () => {
            const error = new Error('dibatalkan');
            error.name = 'AbortError';
            reject(error);
          });
        }),
    );

    const janji = getAgendas();
    const hasil = expect(janji).rejects.toMatchObject({
      name: 'AbortError',
    });
    jest.advanceTimersByTime(1000);
    await hasil;
  });
});

describe('createAgenda', () => {
  test('mengirim POST dengan body JSON', async () => {
    const agenda = { judul: 'Rapat Prodi' };
    global.fetch.mockResolvedValue(respons({ id: '9', ...agenda }));

    const hasil = await createAgenda(agenda);

    const [url, opsi] = global.fetch.mock.calls[0];
    expect(url).toBe('http://server-uji/agendas');
    expect(opsi.method).toBe('POST');
    expect(JSON.parse(opsi.body)).toEqual(agenda);
    expect(hasil.id).toBe('9');
  });
});
