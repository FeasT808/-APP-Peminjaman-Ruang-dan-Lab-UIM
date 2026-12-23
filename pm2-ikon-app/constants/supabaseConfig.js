export function getSupabaseConfig(
  urlValue = process.env.EXPO_PUBLIC_SUPABASE_URL,
  keyValue = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
) {
  const url = urlValue?.trim();
  const key = keyValue?.trim();

  if (!url || !key) {
    return {
      url: null,
      key: null,
      error:
        'Isi EXPO_PUBLIC_SUPABASE_URL dan EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY pada file .env.',
    };
  }

  let parsedUrl;
  try {
    parsedUrl = new URL(url);
  } catch {
    return { url: null, key: null, error: 'URL Supabase tidak valid.' };
  }

  if (parsedUrl.protocol !== 'https:') {
    return {
      url: null,
      key: null,
      error: 'URL Supabase harus menggunakan HTTPS.',
    };
  }

  if (key.startsWith('sb_secret_') || key.startsWith('eyJ')) {
    return {
      url: null,
      key: null,
      error: 'Gunakan publishable key, bukan secret key atau JWT key.',
    };
  }

  if (!key.startsWith('sb_publishable_')) {
    return {
      url: null,
      key: null,
      error: 'Publishable key Supabase harus diawali sb_publishable_.',
    };
  }

  return { url, key, error: null };
}
