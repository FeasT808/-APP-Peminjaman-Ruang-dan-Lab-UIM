// contexts/SessionContext.js
// Sesi dikelola Supabase Auth; profil dan role selalu dibaca dari database.
 
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { supabase, supabaseConfigError } from '../services/supabase';
 
const SessionContext = createContext(null);
 
export function SessionProvider({ children }) {
  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);
  const [restoring, setRestoring] = useState(true);
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileError, setProfileError] = useState('');
 
  useEffect(() => {
    if (!supabase) {
      setRestoring(false);
      return undefined;
    }

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setRestoring(false);
      setProfileError('');
      if (!nextSession) setProfile(null);
    });

    return () => subscription.unsubscribe();
  }, []);
 
  useEffect(() => {
    if (!supabase || !session?.user?.id) {
      setProfile(null);
      setProfileLoading(false);
      return undefined;
    }

    let active = true;
    setProfile(null);
    setProfileLoading(true);
    setProfileError('');

    supabase
      .from('profiles')
      .select('id, nama, role')
      .eq('id', session.user.id)
      .single()
      .then(({ data, error }) => {
        if (error) throw error;
        if (active) setProfile(data);
      })
      .catch((error) => {
        if (active) setProfileError(error.message);
      })
      .finally(() => {
        if (active) setProfileLoading(false);
      });
 
    return () => {
      active = false;
    };
  }, [session?.user?.id]);

  const login = useCallback(async (email, password) => {
    if (!supabase) throw new Error(supabaseConfigError);

    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (error) throw error;
  }, []);

  const register = useCallback(async (email, password, nama) => {
    if (!supabase) throw new Error(supabaseConfigError);

    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: { nama: nama.trim() },
      },
    });
    if (error) throw error;

    return !data.session;
  }, []);

  const logout = useCallback(async () => {
    if (!supabase) throw new Error(supabaseConfigError);

    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  }, []);
 
  const value = useMemo(
    () => ({
      session,
      profile,
      restoring,
      profileLoading,
      profileError,
      supabaseConfigError,
      login,
      register,
      logout,
    }),
    [
      session,
      profile,
      restoring,
      profileLoading,
      profileError,
      login,
      register,
      logout,
    ],
  );
 
  return <SessionContext value={value}>{children}</SessionContext>;
}
 
export function useSession() {
  const context = useContext(SessionContext);
  if (!context) {
    throw new Error('useSession harus dipakai di dalam SessionProvider');
  }
  return context;
}
