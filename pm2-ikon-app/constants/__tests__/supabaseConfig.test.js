import { getSupabaseConfig } from '../supabaseConfig';

const PROJECT_URL = 'https://project.supabase.co';
const PUBLISHABLE_KEY = 'sb_publishable_example';

describe('getSupabaseConfig', () => {
  test('requires both Supabase environment variables', () => {
    expect(getSupabaseConfig('', '').error).toContain(
      'EXPO_PUBLIC_SUPABASE_URL',
    );
  });

  test('accepts the team project URL and publishable key', () => {
    expect(
      getSupabaseConfig(PROJECT_URL, PUBLISHABLE_KEY),
    ).toEqual({ url: PROJECT_URL, key: PUBLISHABLE_KEY, error: null });
  });

  test('rejects an insecure URL and a secret key', () => {
    expect(
      getSupabaseConfig('http://project.supabase.co', PUBLISHABLE_KEY).error,
    ).toContain('HTTPS');

    expect(
      getSupabaseConfig(PROJECT_URL, 'sb_secret_example').error,
    ).toContain('secret key');

    expect(
      getSupabaseConfig(
        PROJECT_URL,
        'eyJhbGciOiJIUzI1NiJ9.eyJyb2xlIjoic2VydmljZV9yb2xlIn0.signature',
      ).error,
    ).toContain('JWT key');
  });
});
