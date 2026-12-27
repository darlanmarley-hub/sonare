import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BarChart3,
  BookOpen,
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CloudOff,
  Crosshair,
  Download,
  Eye,
  FileMusic,
  Flame,
  Folder,
  FolderOpen,
  Globe,
  Heart,
  Home,
  LogOut,
  Mic,
  MicOff,
  Play,
  Printer,
  RefreshCw,
  Share,
  Smartphone,
  Sparkles,
  Square,
  Trash2,
  User,
  Volume2,
  VolumeX,
  WifiOff,
  X,
} from 'lucide-react';
import type { User as SupabaseUser } from '@supabase/supabase-js';
import { midiToPtName, PitchDetector } from './audio/pitchDetector';
import { soundEngine } from './audio/soundEngine';
import { setScrubbingActive } from './components/sheetLabelHelper';
import { cacheAppShellForOffline } from './lib/offlineCache';
import {
  LANGUAGE_OPTIONS,
  TRANSLATIONS,
  getInstrumentI18n,
  translateLessonTitle,
  translateNoteLabel,
  translateStepLabel,
  type LanguageId,
} from './i18n/translations';
import { FullLessonSheet } from './components/FullLessonSheet';
import { AuthGate } from './components/AuthGate';
import { SheetMusic } from './components/SheetMusic';
import { isSupabaseConfigured, supabase } from './lib/supabase';
import {
  claimSingleActiveSession,
  clearCloudProgress,
  fetchCloudState,
  isCurrentSessionStillActive,
  mergeLocalIntoCloud,
  setCloudFavoriteItem,
  setCloudProgressItem,
  upsertCloudProfile,
  type CloudSubscription,
} from './lib/supabaseSync';
import { INSTRUMENT_LIST, INSTRUMENTS } from './music/instruments';
import {
  generateLessonExercise,
  LESSONS,
  type LessonId,
} from './music/lessons';
import type { InstrumentId } from './music/types';

export function App() {
  const [view, setView] = useState<'folders' | 'sheet'>('folders');
  const [homeTab, setHomeTab] = useState<'folders' | 'stats' | 'favorites' | 'profile'>('folders');
  const [expandedFolder, setExpandedFolder] = useState<string | null>(null);
  const [lessonId, setLessonId] = useState<LessonId>('lesson1');
  const [lessonStep, setLessonStep] = useState<number>(1);
  const [fullPageView, setFullPageView] = useState<boolean>(false);

  const [instrumentId, setInstrumentId] = useState<InstrumentId>(() => {
    const saved = localStorage.getItem('soprolab_instrument');
    return saved && saved in INSTRUMENTS ? (saved as InstrumentId) : 'clarinet';
  });
  const [lang, setLang] = useState<LanguageId>(() => {
    try {
      const fromUrl =
        typeof window !== 'undefined'
          ? (new URLSearchParams(window.location.search).get('lang') as LanguageId | null)
          : null;
      if (fromUrl && TRANSLATIONS[fromUrl]) {
        localStorage.setItem('soprolab_language', fromUrl);
        return fromUrl;
      }
      const saved = localStorage.getItem('soprolab_language') as LanguageId | null;
      return saved && TRANSLATIONS[saved] ? saved : 'pt';
    } catch {
      return 'pt';
    }
  });
  const t = TRANSLATIONS[lang];
  const [seed, setSeed] = useState<number>(() => Date.now());

  const [bpm, setBpm] = useState<number>(72);
  const [metronomeEnabled, setMetronomeEnabled] = useState<boolean>(true);
  const [practiceMode, setPracticeMode] = useState<boolean>(false);
  const playAudioNotes = !practiceMode;
  const [micError, setMicError] = useState<string | null>(null);
  const [wrongNoteKeys, setWrongNoteKeys] = useState<Set<string>>(() => new Set());
  const [wrongFeedback, setWrongFeedback] = useState<{
    expected: string;
    heard: string;
  } | null>(null);
  const pitchDetectorRef = useRef<PitchDetector | null>(null);
  const noteStartAtRef = useRef<number>(0);
  const wrongStreakRef = useRef<number>(0);
  const [countIn] = useState<boolean>(true);
  const [showNoteNames, setShowNoteNames] = useState<boolean>(false);
  const [selectMeasureMode, setSelectMeasureMode] = useState<boolean>(false);
  const [autoScroll] = useState<boolean>(true);

  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [droneOn] = useState<boolean>(false);
  const [currentBeat, setCurrentBeat] = useState<number>(0);
  const isSeekingRef = useRef<boolean>(false);
  const wasPlayingBeforeSeekRef = useRef<boolean>(false);
  const [activeNote, setActiveNote] = useState<{
    measureIdx: number;
    noteIdx: number;
  } | null>(null);
  const [activeFullNote, setActiveFullNote] = useState<{
    exerciseIdx: number;
    measureIdx: number;
    noteIdx: number;
  } | null>(null);

  const [doneKeys, setDoneKeys] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('soprolab_done_keys');
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });
  const completedCount = doneKeys.length;

  const [favoriteKeys, setFavoriteKeys] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('soprolab_favorite_keys');
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [profileName, setProfileName] = useState<string>(() => {
    try {
      return localStorage.getItem('soprolab_profile_name') || 'Estudante';
    } catch {
      return 'Estudante';
    }
  });
  const [profilePhoto, setProfilePhoto] = useState<string | null>(() => {
    try {
      return localStorage.getItem('soprolab_profile_photo');
    } catch {
      return null;
    }
  });
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [offlineMode, setOfflineMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem('soprolab_offline_mode') === '1';
    } catch {
      return false;
    }
  });
  const [offlineDownloading, setOfflineDownloading] = useState<boolean>(false);
  const [offlineStatusMsg, setOfflineStatusMsg] = useState<string | null>(null);
  const photoInputRef = useRef<HTMLInputElement | null>(null);
  const [signedOut, setSignedOut] = useState<boolean>(false);
  const [authUser, setAuthUser] = useState<SupabaseUser | null>(null);
  const [authInitializing, setAuthInitializing] = useState<boolean>(() => isSupabaseConfigured);
  const [kickedByOtherDevice, setKickedByOtherDevice] = useState<boolean>(false);
  const [subscription, setSubscription] = useState<CloudSubscription | null>(() => {
    try {
      const saved = localStorage.getItem('soprolab_subscription');
      return saved ? (JSON.parse(saved) as CloudSubscription) : null;
    } catch {
      return null;
    }
  });
  const [recoveryMode, setRecoveryMode] = useState<boolean>(false);
  const [newPassword, setNewPassword] = useState<string>('');
  const [authEmail, setAuthEmail] = useState<string>('');
  const [authPassword, setAuthPassword] = useState<string>('');
  const [authLoading, setAuthLoading] = useState<boolean>(false);
  const [authMessage, setAuthMessage] = useState<string | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const [installManual, setInstallManual] = useState<'android' | 'ios' | null>(null);
  const [showInstallCard, setShowInstallCard] = useState<boolean>(() => {
    try {
      return localStorage.getItem('soprolab_hide_install_card_v2') !== '1';
    } catch {
      return true;
    }
  });
  const deferredInstallPromptRef = useRef<{
    prompt: () => Promise<void>;
    userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
  } | null>(null);

  const bpmHoldTimerRef = useRef<number | null>(null);
  const skipNextStopRef = useRef<boolean>(false);

  const stopBpmHold = useCallback(() => {
    if (bpmHoldTimerRef.current !== null) {
      window.clearTimeout(bpmHoldTimerRef.current);
      bpmHoldTimerRef.current = null;
    }
  }, []);

  const startBpmHold = useCallback(
    (delta: 1 | -1) => {
      stopBpmHold();
      const stepBpm = () => {
        soundEngine.playBip(delta > 0);
        setBpm((b) => Math.min(180, Math.max(40, b + delta)));
      };

      stepBpm();
      let delay = 340;
      const scheduleNext = () => {
        bpmHoldTimerRef.current = window.setTimeout(() => {
          stepBpm();
          delay = Math.max(45, Math.round(delay * 0.78));
          scheduleNext();
        }, delay);
      };
      scheduleNext();
    },
    [stopBpmHold]
  );

  const currentLesson = useMemo(
    () => LESSONS.find((l) => l.id === lessonId) ?? LESSONS[0],
    [lessonId]
  );

  const exercise = useMemo(
    () => generateLessonExercise(lessonId, instrumentId, lessonStep, seed),
    [lessonId, lessonStep, instrumentId, seed]
  );

  const bookExercises = useMemo(
    () =>
      fullPageView
        ? currentLesson.steps
            .slice(0, -1)
            .map((st) => generateLessonExercise(lessonId, instrumentId, st.step, 1))
        : [],
    [fullPageView, currentLesson, lessonId, instrumentId]
  );

  const totalPlaybackBeats = useMemo(
    () =>
      fullPageView
        ? bookExercises.reduce((sum, ex) => sum + ex.totalBeats, 0)
        : exercise.totalBeats,
    [fullPageView, bookExercises, exercise.totalBeats]
  );

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  const handlePhotoSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const size = 160;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.82);
        setProfilePhoto(dataUrl);
        try {
          localStorage.setItem('soprolab_profile_photo', dataUrl);
        } catch {
          // ignore storage quota errors
        }
        if (authUser) {
          void upsertCloudProfile(authUser.id, { avatar_url: dataUrl });
        }
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  }, [authUser]);

  const manualSignOutRef = useRef<boolean>(false);
  const claimingSessionRef = useRef<boolean>(false);

  const stopAudio = useCallback(() => {
    soundEngine.stopPlayback();
    setIsPlaying(false);
    setActiveNote(null);
    setActiveFullNote(null);
    setWrongFeedback(null);
    wrongStreakRef.current = 0;
  }, []);

  const hydrateFromCloud = useCallback(async (user: SupabaseUser) => {
    const localDone = (() => {
      try {
        const s = localStorage.getItem('soprolab_done_keys');
        return s ? (JSON.parse(s) as string[]) : [];
      } catch {
        return [];
      }
    })();
    const localFavs = (() => {
      try {
        const s = localStorage.getItem('soprolab_favorite_keys');
        return s ? (JSON.parse(s) as string[]) : [];
      } catch {
        return [];
      }
    })();

    if (typeof navigator !== 'undefined' && (!navigator.onLine || offlineMode)) {
      return;
    }

    const shouldClaimNew = claimingSessionRef.current;
    claimingSessionRef.current = false;

    if (shouldClaimNew) {
      await claimSingleActiveSession(user.id, true);
      setKickedByOtherDevice(false);
    } else {
      const stillActive = await isCurrentSessionStillActive(user.id);
      if (!stillActive) {
        stopAudio();
        setKickedByOtherDevice(true);
        return;
      }
      setKickedByOtherDevice(false);
      await claimSingleActiveSession(user.id, false);
    }

    await mergeLocalIntoCloud(user.id, localDone, localFavs);
    const cloud = await fetchCloudState(user.id);
    if (!cloud) return;

    setSubscription(cloud.subscription);
    try {
      if (cloud.subscription) {
        localStorage.setItem('soprolab_subscription', JSON.stringify(cloud.subscription));
      } else {
        localStorage.removeItem('soprolab_subscription');
      }
    } catch {
      // ignore storage errors
    }
    const mergedDone = Array.from(new Set([...localDone, ...cloud.doneKeys]));
    const mergedFavs = Array.from(new Set([...localFavs, ...cloud.favoriteKeys]));
    setDoneKeys(mergedDone);
    setFavoriteKeys(mergedFavs);
    localStorage.setItem('soprolab_done_keys', JSON.stringify(mergedDone));
    localStorage.setItem('soprolab_favorite_keys', JSON.stringify(mergedFavs));

    if (cloud.profile) {
      setProfileName(cloud.profile.display_name);
      localStorage.setItem('soprolab_profile_name', cloud.profile.display_name);
      if (cloud.profile.avatar_url) {
        setProfilePhoto(cloud.profile.avatar_url);
        try {
          localStorage.setItem('soprolab_profile_photo', cloud.profile.avatar_url);
        } catch {
          // ignore
        }
      }
      if (cloud.profile.instrument_id) {
        setInstrumentId(cloud.profile.instrument_id);
      }
    } else {
      await upsertCloudProfile(user.id, {
        display_name: localStorage.getItem('soprolab_profile_name') || 'Estudante',
        avatar_url: localStorage.getItem('soprolab_profile_photo'),
        instrument_id: (localStorage.getItem('soprolab_instrument') as InstrumentId) || 'clarinet',
      });
    }
  }, [offlineMode, stopAudio]);

  useEffect(() => {
    if (!supabase) return;
    let mounted = true;

    const getCachedOfflineUser = (): SupabaseUser | null => {
      try {
        const raw = localStorage.getItem('soprolab_offline_user');
        if (!raw) return null;
        return JSON.parse(raw) as SupabaseUser;
      } catch {
        return null;
      }
    };

    const saveCachedOfflineUser = (user: SupabaseUser | null) => {
      try {
        if (user) {
          localStorage.setItem(
            'soprolab_offline_user',
            JSON.stringify({ id: user.id, email: user.email ?? '' })
          );
        } else {
          localStorage.removeItem('soprolab_offline_user');
        }
      } catch {
        // ignore storage errors
      }
    };

    void supabase.auth
      .getSession()
      .then(({ data }) => {
        if (!mounted) return;
        const isOfflineNow =
          (typeof navigator !== 'undefined' && !navigator.onLine) || offlineMode;
        const sessionUser = data.session?.user ?? null;
        const effectiveUser =
          sessionUser ?? (isOfflineNow ? getCachedOfflineUser() : null);

        if (sessionUser) {
          saveCachedOfflineUser(sessionUser);
        }
        setAuthUser(effectiveUser);
        setAuthInitializing(false);
        if (effectiveUser) {
          setSignedOut(false);
          if (!isOfflineNow) {
            void hydrateFromCloud(effectiveUser);
          }
        }
      })
      .catch(() => {
        if (!mounted) return;
        const cachedUser = getCachedOfflineUser();
        if (cachedUser) {
          setAuthUser(cachedUser);
          setSignedOut(false);
        }
        setAuthInitializing(false);
      });

    const { data: sub } = supabase.auth.onAuthStateChange((event, session) => {
      const isOfflineNow =
        (typeof navigator !== 'undefined' && !navigator.onLine) || offlineMode;
      const user = session?.user ?? null;

      if (event === 'PASSWORD_RECOVERY') {
        setRecoveryMode(true);
        setView('folders');
        setHomeTab('profile');
      }

      if (user) {
        manualSignOutRef.current = false;
        saveCachedOfflineUser(user);
        setAuthUser(user);
        setSignedOut(false);
        if (!isOfflineNow) {
          void hydrateFromCloud(user);
        }
      } else if (!manualSignOutRef.current && isOfflineNow) {
        // Never disconnect the user when there is no internet signal or offline mode is active
        const cachedUser = getCachedOfflineUser();
        if (cachedUser) {
          setAuthUser(cachedUser);
          setSignedOut(false);
        }
      } else {
        saveCachedOfflineUser(null);
        setAuthUser(null);
        setSubscription(null);
        try {
          localStorage.removeItem('soprolab_subscription');
        } catch {
          // ignore
        }
      }
    });

    return () => {
      mounted = false;
      sub.subscription.unsubscribe();
    };
  }, [hydrateFromCloud, offlineMode]);

  const kickDuplicateSession = useCallback(() => {
    stopAudio();
    setKickedByOtherDevice(true);
  }, [stopAudio]);

  const handleReconnectHere = useCallback(async () => {
    if (!authUser) return;
    setAuthLoading(true);
    try {
      await claimSingleActiveSession(authUser.id, true);
      setKickedByOtherDevice(false);
      void hydrateFromCloud(authUser);
    } finally {
      setAuthLoading(false);
    }
  }, [authUser, hydrateFromCloud]);

  const handleEnableOfflineMode = useCallback(async () => {
    setOfflineMode(true);
    try {
      localStorage.setItem('soprolab_offline_mode', '1');
    } catch {
      // ignore
    }
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setOfflineStatusMsg('Modo Offline ativado. Usando os dados já salvos no dispositivo.');
      return;
    }
    setOfflineDownloading(true);
    setOfflineStatusMsg('Salvando aplicativo para uso offline...');
    try {
      await cacheAppShellForOffline();
      const result = await soundEngine.preloadAllInstruments((loaded, total) => {
        setOfflineStatusMsg(`Baixando sons dos instrumentos (${loaded}/${total})...`);
      });
      setOfflineStatusMsg(
        `Modo Offline pronto! Aplicativo e ${result.loaded}/${result.total} instrumentos salvos neste dispositivo.`
      );
    } catch {
      setOfflineStatusMsg('Modo Offline ativado. Alguns sons serão baixados quando houver conexão.');
    } finally {
      setOfflineDownloading(false);
    }
  }, []);

  const handleDisableOfflineMode = useCallback(() => {
    setOfflineMode(false);
    setOfflineStatusMsg(null);
    try {
      localStorage.removeItem('soprolab_offline_mode');
    } catch {
      // ignore
    }
    if (authUser && typeof navigator !== 'undefined' && navigator.onLine) {
      void hydrateFromCloud(authUser);
    }
  }, [authUser, hydrateFromCloud]);

  useEffect(() => {
    if (!supabase || !authUser || kickedByOtherDevice || offlineMode) return;
    const sb = supabase;
    let active = true;

    const verifySession = async () => {
      if (!active || claimingSessionRef.current || offlineMode || !navigator.onLine) return;
      const ok = await isCurrentSessionStillActive(authUser.id);
      if (active && !ok) {
        kickDuplicateSession();
      }
    };

    const channel = sb
      .channel(`single-session-${authUser.id}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'user_sessions',
          filter: `user_id=eq.${authUser.id}`,
        },
        () => {
          void verifySession();
        }
      )
      .subscribe();

    const onFocus = () => void verifySession();
    window.addEventListener('focus', onFocus);
    const interval = window.setInterval(() => void verifySession(), 10000);

    return () => {
      active = false;
      window.removeEventListener('focus', onFocus);
      window.clearInterval(interval);
      void sb.removeChannel(channel);
    };
  }, [authUser, kickedByOtherDevice, kickDuplicateSession, offlineMode]);

  useEffect(() => {
    localStorage.setItem('soprolab_instrument', instrumentId);
    void soundEngine.preloadInstrument(instrumentId);
    if (authUser) {
      void upsertCloudProfile(authUser.id, { instrument_id: instrumentId });
    }
  }, [instrumentId, authUser]);

  const handleRefreshApp = useCallback(async () => {
    try {
      if ('serviceWorker' in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map((r) => r.unregister()));
      }
      if (typeof caches !== 'undefined') {
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => caches.delete(k)));
      }
    } catch {
      // ignore cache errors and still reload
    }
    window.location.reload();
  }, []);

  const handleSignOut = useCallback(async () => {
    stopAudio();
    manualSignOutRef.current = true;
    try {
      localStorage.removeItem('soprolab_offline_user');
      localStorage.removeItem('soprolab_subscription');
    } catch {
      // ignore
    }
    if (supabase && authUser) {
      try {
        await supabase.auth.signOut({ scope: 'local' });
      } catch {
        // ignore network errors on sign out
      }
    }
    localStorage.removeItem('soprolab_profile_name');
    setProfileName('Estudante');
    setAuthUser(null);
    setSubscription(null);
    setKickedByOtherDevice(false);
    setRecoveryMode(false);
    setSignedOut(true);
  }, [stopAudio, authUser]);

  const handleAccessEmailRequest = useCallback(
    async (
      targetEmail?: string,
      successText?: string,
      mode: 'welcome' | 'recovery' = 'recovery'
    ) => {
      if (!supabase) return;
      setAuthError(null);
      setAuthMessage(null);
      const email = (targetEmail ?? authEmail).trim();
      if (!email) {
        setAuthError('Informe o e-mail para continuar.');
        return;
      }
      setAuthLoading(true);
      try {
        const { data, error } = await supabase.functions.invoke('validate-access', {
          body: {
            email,
            redirectTo: window.location.origin,
            mode,
            lang,
          },
        });

        if (!error && data?.ok) {
          setAuthMessage(
            successText ??
              (mode === 'welcome'
                ? 'Acesso validado! Enviamos um e-mail para você criar sua senha e entrar.'
                : 'E-mail de recuperação enviado! Verifique sua caixa de entrada para criar sua nova senha.')
          );
          return;
        }

        let serverError: string | null =
          typeof data?.error === 'string' ? data.error : null;

        if (!serverError && error && typeof error === 'object' && 'context' in error) {
          try {
            const ctx = (error as { context?: Response }).context;
            if (ctx && typeof ctx.json === 'function') {
              const errJson = (await ctx.json()) as { error?: unknown };
              if (typeof errJson?.error === 'string') {
                serverError = errJson.error;
              }
            }
          } catch {
            // ignore non-JSON error body
          }
        }

        const isBrevoFailure =
          Boolean(serverError && /brevo/i.test(serverError));
        if (serverError && !isBrevoFailure) {
          setAuthError(serverError);
          return;
        }

        const { error: resetErr } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: window.location.origin,
        });
        if (resetErr) {
          setAuthError(serverError || resetErr.message);
        } else {
          setAuthMessage(
            successText ??
              (mode === 'welcome'
                ? 'Acesso validado! Enviamos o link de acesso para a sua caixa de entrada.'
                : 'Link de recuperação enviado para a sua caixa de entrada.')
          );
        }
      } finally {
        setAuthLoading(false);
      }
    },
    [authEmail, lang]
  );

  const handlePasswordResetRequest = useCallback(
    async (targetEmail?: string, successText?: string) => {
      await handleAccessEmailRequest(targetEmail, successText, 'recovery');
    },
    [handleAccessEmailRequest]
  );

  const handleValidateAccessRequest = useCallback(
    async (purchaseEmail: string) => {
      await handleAccessEmailRequest(
        purchaseEmail,
        'Acesso validado! Enviamos um e-mail para você criar sua senha e entrar.',
        'welcome'
      );
    },
    [handleAccessEmailRequest]
  );

  const handleUpdatePassword = useCallback(async () => {
    if (!supabase) return;
    setAuthError(null);
    setAuthMessage(null);
    if (newPassword.length < 6) {
      setAuthError('A nova senha precisa ter pelo menos 6 caracteres.');
      return;
    }
    setAuthLoading(true);
    try {
      const { error } = await supabase.auth.updateUser({ password: newPassword });
      if (error) {
        setAuthError(error.message);
      } else {
        setNewPassword('');
        setRecoveryMode(false);
        if (authUser) {
          await claimSingleActiveSession(authUser.id, true);
        }
        setAuthMessage('Senha atualizada com sucesso!');
      }
    } finally {
      setAuthLoading(false);
    }
  }, [newPassword]);

  const handleAuthSubmit = useCallback(
    async (mode: 'signin' | 'signup') => {
      if (!supabase) return;
      setAuthError(null);
      setAuthMessage(null);
      setAuthLoading(true);
      try {
        const email = authEmail.trim();
        if (!email || !authPassword) {
          setAuthError('Preencha e-mail e senha.');
          return;
        }
        if (mode === 'signin') {
          claimingSessionRef.current = true;
          const { error } = await supabase.auth.signInWithPassword({
            email,
            password: authPassword,
          });
          if (error) {
            claimingSessionRef.current = false;
            setAuthError(error.message);
          } else {
            setSignedOut(false);
            setAuthPassword('');
          }
        } else {
          claimingSessionRef.current = true;
          const { data, error } = await supabase.auth.signUp({
            email,
            password: authPassword,
          });
          if (error) {
            claimingSessionRef.current = false;
            setAuthError(error.message);
          } else if (data.session) {
            setSignedOut(false);
            setAuthPassword('');
          } else {
            claimingSessionRef.current = false;
            setAuthMessage('Conta criada! Verifique seu e-mail para confirmar o acesso.');
          }
        }
      } finally {
        setAuthLoading(false);
      }
    },
    [authEmail, authPassword]
  );

  const togglePracticeMode = useCallback(async () => {
    if (practiceMode) {
      pitchDetectorRef.current?.stop();
      pitchDetectorRef.current = null;
      soundEngine.setMetronomeBoost(false);
      setPracticeMode(false);
      setMicError(null);
      setWrongFeedback(null);
      wrongStreakRef.current = 0;
      return;
    }

    setMicError(null);
    const detector = new PitchDetector();
    try {
      await detector.start(soundEngine.getAudioContext());
      // Only keep the mic open while playback is active
      if (!isPlaying) {
        detector.stop();
      }
      pitchDetectorRef.current = detector;
      soundEngine.setMetronomeBoost(true);
      setPracticeMode(true);
      setWrongNoteKeys(new Set());
      setWrongFeedback(null);
      wrongStreakRef.current = 0;
    } catch {
      detector.stop();
      soundEngine.setMetronomeBoost(false);
      setMicError('Não foi possível acessar o microfone. Verifique a permissão do navegador.');
      setPracticeMode(false);
    }
  }, [practiceMode, isPlaying]);

  useEffect(() => {
    if (skipNextStopRef.current) {
      skipNextStopRef.current = false;
      return;
    }
    stopAudio();
    setCurrentBeat(0);
    setWrongNoteKeys(new Set());
    setBpm(exercise.recommendedBpm);
    if (droneOn) {
      soundEngine.startDrone(exercise.tonicConcertMidi);
    }
  }, [exercise.id, fullPageView, stopAudio]);

  useEffect(() => {
    return () => {
      stopBpmHold();
      soundEngine.stopPlayback();
      soundEngine.stopDrone();
      pitchDetectorRef.current?.stop();
      pitchDetectorRef.current = null;
    };
  }, [stopBpmHold]);

  useEffect(() => {
    noteStartAtRef.current = Date.now();
    wrongStreakRef.current = 0;
  }, [activeNote, activeFullNote]);

  useEffect(() => {
    if (!practiceMode || !isPlaying) {
      wrongStreakRef.current = 0;
      pitchDetectorRef.current?.stop();
      return;
    }

    const detector = pitchDetectorRef.current ?? new PitchDetector();
    pitchDetectorRef.current = detector;
    if (!detector.isRunning()) {
      void detector.start(soundEngine.getAudioContext()).catch(() => {
        soundEngine.setMetronomeBoost(false);
        setMicError('Não foi possível acessar o microfone. Verifique a permissão do navegador.');
        setPracticeMode(false);
      });
    }

    const timer = window.setInterval(() => {
      if (!detector.isRunning()) return;

      let noteObj:
        | { isRest?: boolean; concertMidi: number; label?: string }
        | undefined;
      let prevNoteMidi: number | null = null;
      let nextNoteMidi: number | null = null;
      let noteKey = '';

      const findAdjacentNonRestMidis = (
        measuresList: { notes: { isRest?: boolean; concertMidi: number }[] }[],
        mIdx: number,
        nIdx: number
      ): { prev: number | null; next: number | null } => {
        let prev: number | null = null;
        let next: number | null = null;

        // Walk backwards for previous non-rest note
        for (let m = mIdx; m >= 0 && prev === null; m--) {
          const notes = measuresList[m]?.notes ?? [];
          const startN = m === mIdx ? nIdx - 1 : notes.length - 1;
          for (let n = startN; n >= 0; n--) {
            const candidate = notes[n];
            if (candidate && !candidate.isRest && candidate.concertMidi > 0) {
              prev = candidate.concertMidi;
              break;
            }
          }
        }

        // Walk forwards for next non-rest note
        for (let m = mIdx; m < measuresList.length && next === null; m++) {
          const notes = measuresList[m]?.notes ?? [];
          const startN = m === mIdx ? nIdx + 1 : 0;
          for (let n = startN; n < notes.length; n++) {
            const candidate = notes[n];
            if (candidate && !candidate.isRest && candidate.concertMidi > 0) {
              next = candidate.concertMidi;
              break;
            }
          }
        }

        return { prev, next };
      };

      if (fullPageView && activeFullNote) {
        const ex = bookExercises[activeFullNote.exerciseIdx];
        noteObj =
          ex?.measures[activeFullNote.measureIdx]?.notes[activeFullNote.noteIdx];
        noteKey = `${activeFullNote.exerciseIdx}-${activeFullNote.measureIdx}-${activeFullNote.noteIdx}`;
        if (ex) {
          const adj = findAdjacentNonRestMidis(
            ex.measures,
            activeFullNote.measureIdx,
            activeFullNote.noteIdx
          );
          prevNoteMidi = adj.prev;
          nextNoteMidi = adj.next;
        }
      } else if (!fullPageView && activeNote) {
        noteObj = exercise.measures[activeNote.measureIdx]?.notes[activeNote.noteIdx];
        noteKey = `${activeNote.measureIdx}-${activeNote.noteIdx}`;
        const adj = findAdjacentNonRestMidis(
          exercise.measures,
          activeNote.measureIdx,
          activeNote.noteIdx
        );
        prevNoteMidi = adj.prev;
        nextNoteMidi = adj.next;
      }

      if (!noteObj || noteObj.isRest || noteObj.concertMidi <= 0) {
        wrongStreakRef.current = 0;
        return;
      }

      // Grace period for tongue attack / note transition
      if (Date.now() - noteStartAtRef.current < 180) return;

      const reading = detector.detect();
      if (!reading) return;

      const semitoneDiff = Math.abs(reading.midiFloat - noteObj.concertMidi);
      const matchesPrevTiming =
        prevNoteMidi !== null && Math.abs(reading.midiFloat - prevNoteMidi) <= 0.65;
      const matchesNextTiming =
        nextNoteMidi !== null && Math.abs(reading.midiFloat - nextNoteMidi) <= 0.65;

      // Only mark red if the student actually played a wrong note,
      // not when they are slightly late (holding previous note) or early (playing next note).
      if (semitoneDiff > 0.65 && !matchesPrevTiming && !matchesNextTiming) {
        wrongStreakRef.current += 1;
        if (wrongStreakRef.current >= 2) {
          setWrongNoteKeys((prev) => {
            if (prev.has(noteKey)) return prev;
            const next = new Set(prev);
            next.add(noteKey);
            return next;
          });
          setWrongFeedback({
            expected: noteObj.label ?? midiToPtName(noteObj.concertMidi),
            heard: midiToPtName(reading.midi),
          });
        }
      } else {
        wrongStreakRef.current = 0;
        setWrongFeedback(null);
      }
    }, 55);

    return () => window.clearInterval(timer);
  }, [practiceMode, isPlaying, fullPageView, activeFullNote, activeNote, bookExercises, exercise]);

  const handleInstrumentChange = (id: InstrumentId) => {
    setInstrumentId(id);
  };

  const handleRegenerate = useCallback(() => {
    setSeed(Date.now() + Math.floor(Math.random() * 10000));
  }, []);

  const highlightNoteAtBeat = useCallback(
    (beat: number) => {
      let cursor = 0;
      if (fullPageView) {
        for (let exIdx = 0; exIdx < bookExercises.length; exIdx++) {
          const ex = bookExercises[exIdx];
          for (let mIdx = 0; mIdx < ex.measures.length; mIdx++) {
            const notes = ex.measures[mIdx].notes;
            for (let nIdx = 0; nIdx < notes.length; nIdx++) {
              const nextCursor = cursor + notes[nIdx].beats;
              if (beat < nextCursor || (exIdx === bookExercises.length - 1 && mIdx === ex.measures.length - 1 && nIdx === notes.length - 1)) {
                setActiveFullNote({ exerciseIdx: exIdx, measureIdx: mIdx, noteIdx: nIdx });
                return;
              }
              cursor = nextCursor;
            }
          }
        }
        return;
      }

      for (let mIdx = 0; mIdx < exercise.measures.length; mIdx++) {
        const notes = exercise.measures[mIdx].notes;
        for (let nIdx = 0; nIdx < notes.length; nIdx++) {
          const nextCursor = cursor + notes[nIdx].beats;
          if (beat < nextCursor || (mIdx === exercise.measures.length - 1 && nIdx === notes.length - 1)) {
            setActiveNote({ measureIdx: mIdx, noteIdx: nIdx });
            return;
          }
          cursor = nextCursor;
        }
      }
    },
    [fullPageView, bookExercises, exercise]
  );

  const startPlaybackAt = useCallback(
    (startBeat: number) => {
      const clampedBeat = Math.max(
        0,
        startBeat >= totalPlaybackBeats - 0.05 ? 0 : startBeat
      );
      setCurrentBeat(clampedBeat);
      setIsPlaying(true);
      setActiveNote(null);
      setActiveFullNote(null);
      setWrongNoteKeys(new Set());
      setWrongFeedback(null);
      wrongStreakRef.current = 0;

      if (fullPageView) {
        soundEngine.startSequencePlayback(
          bookExercises,
          bpm,
          { metronomeEnabled, playAudioNotes, countIn, startAtBeat: clampedBeat },
          {
            onNoteActive: (exerciseIdx, measureIdx, noteIdx) => {
              setActiveFullNote({ exerciseIdx, measureIdx, noteIdx });
            },
            onProgress: (b) => {
              if (!isSeekingRef.current) {
                setCurrentBeat(b);
              }
            },
            onFinish: () => {
              setIsPlaying(false);
              setActiveFullNote(null);
              setCurrentBeat(0);
            },
          }
        );
        return;
      }

      soundEngine.startPlayback(
        exercise,
        bpm,
        { metronomeEnabled, playAudioNotes, countIn, startAtBeat: clampedBeat },
        {
          onNoteActive: (measureIdx, noteIdx) => {
            setActiveNote({ measureIdx, noteIdx });
          },
          onProgress: (b) => {
            if (!isSeekingRef.current) {
              setCurrentBeat(b);
            }
          },
          onFinish: () => {
            setIsPlaying(false);
            setActiveNote(null);
            setCurrentBeat(0);
          },
        }
      );
    },
    [
      totalPlaybackBeats,
      fullPageView,
      bookExercises,
      exercise,
      bpm,
      metronomeEnabled,
      playAudioNotes,
      countIn,
    ]
  );

  const handleTogglePlay = useCallback(() => {
    if (isPlaying) {
      stopAudio();
      return;
    }
    startPlaybackAt(currentBeat);
  }, [isPlaying, stopAudio, startPlaybackAt, currentBeat]);

  const toggleSelectMeasureMode = useCallback(() => {
    const next = !selectMeasureMode;
    if (next && isPlaying) {
      stopAudio();
    }
    setSelectMeasureMode(next);
  }, [selectMeasureMode, isPlaying, stopAudio]);

  const handleSelectSingleMeasure = useCallback(
    (measureIdx: number) => {
      let targetBeat = 0;
      for (let i = 0; i < measureIdx && i < exercise.measures.length; i++) {
        for (const n of exercise.measures[i].notes) {
          targetBeat += n.beats;
        }
      }
      setSelectMeasureMode(false);
      startPlaybackAt(targetBeat);
    },
    [exercise, startPlaybackAt]
  );

  const handleSelectFullMeasure = useCallback(
    (exerciseIdx: number, measureIdx: number) => {
      let targetBeat = 0;
      for (let ex = 0; ex < exerciseIdx && ex < bookExercises.length; ex++) {
        targetBeat += bookExercises[ex].totalBeats;
      }
      const targetEx = bookExercises[exerciseIdx];
      if (targetEx) {
        for (let i = 0; i < measureIdx && i < targetEx.measures.length; i++) {
          for (const n of targetEx.measures[i].notes) {
            targetBeat += n.beats;
          }
        }
      }
      setSelectMeasureMode(false);
      startPlaybackAt(targetBeat);
    },
    [bookExercises, startPlaybackAt]
  );

  const currentItemKey = fullPageView
    ? `full-${lessonId}`
    : `${lessonId}-step${lessonStep}`;
  const markedDone = doneKeys.includes(currentItemKey);
  const isFavorited = favoriteKeys.includes(currentItemKey);

  const handleMarkDone = () => {
    const willComplete = !doneKeys.includes(currentItemKey);
    setDoneKeys((prev) => {
      const next = willComplete
        ? [...prev, currentItemKey]
        : prev.filter((k) => k !== currentItemKey);
      localStorage.setItem('soprolab_done_keys', JSON.stringify(next));
      return next;
    });
    if (authUser) {
      void setCloudProgressItem(authUser.id, currentItemKey, willComplete);
    }
  };

  const handleToggleFavorite = () => {
    const willFav = !favoriteKeys.includes(currentItemKey);
    setFavoriteKeys((prev) => {
      const next = willFav
        ? [...prev, currentItemKey]
        : prev.filter((k) => k !== currentItemKey);
      localStorage.setItem('soprolab_favorite_keys', JSON.stringify(next));
      return next;
    });
    if (authUser) {
      void setCloudFavoriteItem(authUser.id, currentItemKey, willFav);
    }
  };

  useEffect(() => {
    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      deferredInstallPromptRef.current = e as unknown as {
        prompt: () => Promise<void>;
        userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
      };
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    return () => window.removeEventListener('beforeinstallprompt', onBeforeInstall);
  }, []);

  const handleAndroidInstall = useCallback(async () => {
    const promptEv = deferredInstallPromptRef.current;
    if (promptEv) {
      await promptEv.prompt();
      await promptEv.userChoice;
      deferredInstallPromptRef.current = null;
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLSelectElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (view === 'sheet' && e.code === 'Space') {
        e.preventDefault();
        handleTogglePlay();
      } else if (view === 'sheet' && (e.key === 'g' || e.key === 'G')) {
        e.preventDefault();
        handleRegenerate();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [view, handleTogglePlay, handleRegenerate]);

  const openExerciseSheet = (targetLessonId: LessonId, step: number, fullPage = false) => {
    stopAudio();
    setLessonId(targetLessonId);
    setLessonStep(step);
    setFullPageView(fullPage);
    const targetLesson = LESSONS.find((l) => l.id === targetLessonId) ?? LESSONS[0];
    if (step === targetLesson.steps[targetLesson.steps.length - 1].step) {
      handleRegenerate();
    }
    setView('sheet');
  };

  const currentLessonIndex = LESSONS.findIndex((l) => l.id === lessonId);
  const canGoPrev = fullPageView
    ? currentLessonIndex > 0
    : lessonStep > 1 || currentLessonIndex > 0;
  const canGoNext = fullPageView
    ? currentLessonIndex < LESSONS.length - 1
    : lessonStep < currentLesson.steps.length || currentLessonIndex < LESSONS.length - 1;

  const handlePrevExercise = () => {
    if (fullPageView) {
      if (currentLessonIndex > 0) {
        openExerciseSheet(LESSONS[currentLessonIndex - 1].id, 1, true);
      }
      return;
    }
    if (lessonStep > 1) {
      openExerciseSheet(lessonId, lessonStep - 1, false);
    } else if (currentLessonIndex > 0) {
      const prevLesson = LESSONS[currentLessonIndex - 1];
      openExerciseSheet(prevLesson.id, prevLesson.steps[prevLesson.steps.length - 1].step, false);
    }
  };

  const handleNextExercise = () => {
    if (fullPageView) {
      if (currentLessonIndex < LESSONS.length - 1) {
        openExerciseSheet(LESSONS[currentLessonIndex + 1].id, 1, true);
      }
      return;
    }
    if (lessonStep < currentLesson.steps.length) {
      openExerciseSheet(lessonId, lessonStep + 1, false);
    } else if (currentLessonIndex < LESSONS.length - 1) {
      openExerciseSheet(LESSONS[currentLessonIndex + 1].id, 1, false);
    }
  };

  const appContent = (
    <div className="min-h-[100dvh] w-full overflow-x-clip bg-slate-950 text-slate-100 flex flex-col">
      {/* Top Bar */}
      <header className="no-print border-b border-slate-800/80 bg-slate-900/90 backdrop-blur-md sticky top-0 z-20 pt-[calc(env(safe-area-inset-top,0px)+1.25rem)] pb-2.5 sm:py-0">
        <div className="max-w-5xl mx-auto px-3 sm:px-6 min-h-12 sm:min-h-16 flex items-center justify-between gap-2 sm:gap-4">
          <div
            onClick={() => {
              stopAudio();
              setView('folders');
            }}
            className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1 cursor-pointer"
          >
            <img
              src="/pwa-192x192.png"
              alt="Sonare"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl object-cover shadow-lg shadow-indigo-600/25 shrink-0"
            />
            <div className="min-w-0">
              <h1 className="text-sm sm:text-base font-bold tracking-tight text-white leading-none">
                Sonare
              </h1>
              <p className="text-[10px] sm:text-xs text-slate-400 mt-0.5 leading-tight">
                {t.tagline}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-800/90 border border-slate-700/70 text-xs font-medium text-amber-300">
              <Flame className="w-3.5 h-3.5 text-amber-400" />
              <span>{completedCount} {t.completedCount}</span>
            </div>

            <div className="flex items-center gap-1.5 justify-end">
              {view === 'folders' ? (
                <div className="flex items-center gap-1.5 bg-slate-800 border border-slate-700 rounded-xl px-2.5 py-1.5 focus-within:ring-2 focus-within:ring-indigo-500">
                  <Globe className="w-4 h-4 text-indigo-400 shrink-0" />
                  <select
                    aria-label={t.languageLabel}
                    title={t.languageLabel}
                    value={lang}
                    onChange={(e) => {
                      const next = e.target.value as LanguageId;
                      setLang(next);
                      try {
                        localStorage.setItem('soprolab_language', next);
                      } catch {
                        // ignore
                      }
                    }}
                    className="bg-slate-800 text-slate-100 text-xs sm:text-sm font-semibold focus:outline-none cursor-pointer pr-1"
                  >
                    {LANGUAGE_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              ) : (
                <>
                  <select
                    aria-label={t.instrumentLabel}
                    value={instrumentId}
                    onChange={(e) => handleInstrumentChange(e.target.value as InstrumentId)}
                    className="max-w-[132px] sm:max-w-none bg-slate-800 border border-slate-700 text-slate-100 text-xs sm:text-sm rounded-lg px-2.5 py-1.5 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    {INSTRUMENT_LIST.map((inst) => (
                      <option key={inst.id} value={inst.id}>
                        {getInstrumentI18n(inst.id, lang).short}
                      </option>
                    ))}
                  </select>

                  <button
                    onClick={() => window.print()}
                    title={t.printTitle}
                    className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 transition-colors cursor-pointer"
                  >
                    <Printer className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {view === 'folders' && showInstallCard && (
          <div className="max-w-5xl mx-auto px-3 sm:px-6 pt-2 pb-3 border-t border-slate-800/70 space-y-2">
            <div className="flex items-center justify-between gap-2 px-1">
              <p className="text-xs sm:text-sm font-medium text-slate-300">
                {t.installPrompt}
              </p>
              <button
                type="button"
                onClick={() => {
                  setShowInstallCard(false);
                  try {
                    localStorage.setItem('soprolab_hide_install_card_v2', '1');
                  } catch {
                    // ignore
                  }
                }}
                title={t.closeLabel}
                aria-label={t.closeLabel}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  void handleAndroidInstall();
                  setInstallManual('android');
                }}
                className="rounded-2xl border border-emerald-500/30 bg-slate-900/90 hover:bg-slate-800/90 p-2.5 sm:p-3 flex items-center gap-2.5 text-left transition-colors cursor-pointer"
              >
                <span className="w-8 h-8 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                  <Smartphone className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-white truncate">{t.androidLabel}</div>
                  <div className="text-[10px] text-emerald-300/90 truncate">{t.addToScreen}</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setInstallManual('ios')}
                className="rounded-2xl border border-indigo-500/30 bg-slate-900/90 hover:bg-slate-800/90 p-2.5 sm:p-3 flex items-center gap-2.5 text-left transition-colors cursor-pointer"
              >
                <span className="w-8 h-8 rounded-xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center text-indigo-400 shrink-0">
                  <Share className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-white truncate">{t.iosLabel}</div>
                  <div className="text-[10px] text-indigo-300/90 truncate">{t.addToScreen}</div>
                </div>
              </button>
            </div>
          </div>
        )}
      </header>

      {/* VIEW 1: PÁGINA INICIAL (PASTAS / ESTATÍSTICAS / FAVORITOS / PERFIL) */}
      {view === 'folders' && (
        <>
          <main className="flex-1 max-w-4xl w-full mx-auto px-3 sm:px-6 py-4 sm:py-8 pb-24 sm:pb-28 space-y-2.5 sm:space-y-3">

            {installManual && (
              <div
                className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
                onClick={() => setInstallManual(null)}
              >
                <div
                  className="w-full max-w-sm rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-2xl space-y-4"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`w-8 h-8 rounded-xl flex items-center justify-center border shrink-0 ${
                          installManual === 'android'
                            ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400'
                            : 'bg-indigo-500/15 border-indigo-500/30 text-indigo-400'
                        }`}
                      >
                        {installManual === 'android' ? (
                          <Smartphone className="w-4 h-4" />
                        ) : (
                          <Share className="w-4 h-4" />
                        )}
                      </span>
                      <div>
                        <h3 className="text-sm font-bold text-white">
                          {installManual === 'android'
                            ? t.installOnAndroid
                            : t.installOnIos}
                        </h3>
                        <p className="text-[11px] text-slate-400">
                          {installManual === 'android'
                            ? t.chromeBrowser
                            : t.safariBrowser}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setInstallManual(null)}
                      aria-label={t.closeLabel}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {installManual === 'android' ? (
                    <div className="space-y-3">
                      <ol className="text-xs text-slate-200 leading-relaxed space-y-2 list-decimal list-inside">
                        {t.androidSteps.map((stepText, idx) => (
                          <li key={idx}>{stepText}</li>
                        ))}
                      </ol>
                    </div>
                  ) : (
                    <ol className="text-xs text-slate-200 leading-relaxed space-y-2 list-decimal list-inside">
                      {t.iosSteps.map((stepText, idx) => (
                        <li key={idx}>{stepText}</li>
                      ))}
                    </ol>
                  )}

                  <button
                    type="button"
                    onClick={() => setInstallManual(null)}
                    className="w-full py-2 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition-colors cursor-pointer"
                  >
                    {t.gotIt}
                  </button>
                </div>
              </div>
            )}

            {homeTab === 'folders' && (
              <div className="bg-gradient-to-r from-indigo-950/80 via-slate-900/90 to-indigo-950/70 border border-indigo-500/45 rounded-2xl px-4 py-3.5 flex items-center justify-between gap-3 shadow-lg shadow-indigo-950/30">
                <span className="text-sm font-bold text-indigo-200 shrink-0">
                  {t.instrumentLabel}:
                </span>
                <select
                  aria-label={t.instrumentLabel}
                  value={instrumentId}
                  onChange={(e) => handleInstrumentChange(e.target.value as InstrumentId)}
                  className="flex-1 sm:flex-none sm:min-w-[260px] bg-indigo-600/25 hover:bg-indigo-600/35 border border-indigo-400/60 text-white text-sm sm:text-base rounded-xl px-3.5 py-2.5 font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-400 cursor-pointer transition-colors"
                >
                  {INSTRUMENT_LIST.map((inst) => (
                    <option key={inst.id} value={inst.id} className="bg-slate-900 text-white">
                      {getInstrumentI18n(inst.id, lang).name}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {homeTab === 'folders' &&
              LESSONS.map((ls) => {
            const isOpen = expandedFolder === ls.id;
            return (
              <div
                key={ls.id}
                className="bg-slate-900/80 border border-slate-800 rounded-2xl overflow-hidden transition-all"
              >
                <button
                  onClick={() => setExpandedFolder(isOpen ? null : ls.id)}
                  className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 hover:bg-slate-900 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center text-indigo-400 shrink-0">
                      {isOpen ? (
                        <FolderOpen className="w-5 h-5" />
                      ) : (
                        <Folder className="w-5 h-5" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-lg sm:text-xl font-bold text-white truncate">
                        {translateLessonTitle(ls.id, ls.title, lang)}
                      </h2>
                      <p className="text-sm text-slate-400 mt-0.5">
                        {ls.steps.length} {t.exercisesWord}
                      </p>
                    </div>
                  </div>
                  <ChevronRight
                    className={`w-5 h-5 text-slate-400 transition-transform shrink-0 ${
                      isOpen ? 'rotate-90 text-indigo-400' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-slate-800/80 bg-slate-950/40 p-4 space-y-3">
                    {/* Botão principal: Partitura Completa */}
                    {(() => {
                      const isFullDone = doneKeys.includes(`full-${ls.id}`);
                      return (
                        <button
                          onClick={() => openExerciseSheet(ls.id, 1, true)}
                          className={`w-full flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl font-semibold text-base transition-colors cursor-pointer border ${
                            isFullDone
                              ? 'bg-emerald-500/20 hover:bg-emerald-500/30 border-emerald-500/45 text-emerald-200'
                              : 'bg-indigo-500/15 hover:bg-indigo-500/25 border-indigo-500/35 text-indigo-200'
                          }`}
                        >
                          <span className="flex items-center gap-2.5">
                            {isFullDone ? (
                              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                            ) : (
                              <BookOpen className="w-5 h-5 text-indigo-400" />
                            )}
                            {t.fullLessonTitle} ({t.fullLessonSubtitle})
                          </span>
                          <ChevronRight className="w-5 h-5" />
                        </button>
                      );
                    })()}

                    {/* Lista de exercícios individuais */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                      {ls.steps.map((st, idx) => {
                        const isVariation = idx === ls.steps.length - 1;
                        const isStepDone = doneKeys.includes(`${ls.id}-step${st.step}`);
                        return (
                          <button
                            key={st.step}
                            onClick={() => openExerciseSheet(ls.id, st.step, false)}
                            className={`text-left px-3.5 py-2.5 rounded-xl border transition-all cursor-pointer flex items-center gap-2.5 ${
                              isStepDone
                                ? 'bg-emerald-600/25 hover:bg-emerald-600/35 border-emerald-500/70 text-emerald-100'
                                : isVariation
                                ? 'bg-emerald-950/30 hover:bg-emerald-950/50 border-emerald-700/50 text-emerald-200'
                                : 'bg-slate-900/70 hover:bg-slate-800 border-slate-800 text-slate-200'
                            }`}
                          >
                            {isStepDone ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                            ) : isVariation ? (
                              <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
                            ) : (
                              <FileMusic className="w-4 h-4 text-indigo-400 shrink-0" />
                            )}
                            <div className="min-w-0">
                              <div className="text-base font-bold">{translateStepLabel(st.label, lang)}</div>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {/* Barra de progresso dos exercícios */}
                    {(() => {
                      const totalSteps = ls.steps.length;
                      const completedSteps = ls.steps.filter((st) =>
                        doneKeys.includes(`${ls.id}-step${st.step}`)
                      ).length;
                      const pct =
                        totalSteps > 0
                          ? Math.round((completedSteps / totalSteps) * 100)
                          : 0;
                      return (
                        <div className="pt-2 border-t border-slate-800/70">
                          <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5">
                            <span>{t.progressLabel}</span>
                            <span className="font-mono font-semibold text-slate-300">
                              {completedSteps}/{totalSteps} ({pct}%)
                            </span>
                          </div>
                          <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-emerald-500 transition-all duration-300"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                )}
              </div>
            );
          })}

            {homeTab === 'stats' && (() => {
              const totalStepsAll = LESSONS.reduce((acc, ls) => acc + ls.steps.length, 0);
              const totalDoneExercises = LESSONS.reduce(
                (acc, ls) =>
                  acc +
                  ls.steps.filter((st) => doneKeys.includes(`${ls.id}-step${st.step}`)).length,
                0
              );
              const overallPct =
                totalStepsAll > 0 ? Math.round((totalDoneExercises / totalStepsAll) * 100) : 0;

              return (
                <div className="space-y-4">
                  <h2 className="text-lg font-bold text-white px-1">{t.statsTitle}</h2>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4">
                      <div className="text-xs text-slate-400">{t.exercisesDone}</div>
                      <div className="text-2xl font-bold text-white mt-1">
                        {totalDoneExercises}
                        <span className="text-sm font-normal text-slate-400">/{totalStepsAll}</span>
                      </div>
                    </div>
                    <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4">
                      <div className="text-xs text-slate-400">{t.overallProgress}</div>
                      <div className="text-2xl font-bold text-emerald-400 mt-1">{overallPct}%</div>
                    </div>
                    <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4">
                      <div className="text-xs text-slate-400">{t.favoritesWord}</div>
                      <div className="text-2xl font-bold text-rose-400 mt-1">
                        {favoriteKeys.length}
                      </div>
                    </div>
                    <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4">
                      <div className="text-xs text-slate-400">{t.totalCompleted}</div>
                      <div className="text-2xl font-bold text-amber-400 mt-1">{completedCount}</div>
                    </div>
                  </div>

                  <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 space-y-3">
                    <div className="text-sm font-semibold text-slate-200">{t.progressByLesson}</div>
                    <div className="space-y-2.5 max-h-[55vh] overflow-y-auto pr-1">
                      {LESSONS.map((ls) => {
                        const done = ls.steps.filter((st) =>
                          doneKeys.includes(`${ls.id}-step${st.step}`)
                        ).length;
                        const pct =
                          ls.steps.length > 0 ? Math.round((done / ls.steps.length) * 100) : 0;
                        return (
                          <div key={ls.id} className="space-y-1">
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-slate-300 truncate pr-2">
                                {translateLessonTitle(ls.id, ls.title, lang)}
                              </span>
                              <span className="font-mono text-slate-400 shrink-0">
                                {done}/{ls.steps.length} ({pct}%)
                              </span>
                            </div>
                            <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
                              <div
                                className="h-full rounded-full bg-indigo-500 transition-all"
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })()}

            {homeTab === 'favorites' && (
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-white px-1">{t.favoritesTitle}</h2>
                {favoriteKeys.length === 0 ? (
                  <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-8 text-center space-y-2">
                    <Heart className="w-8 h-8 text-slate-600 mx-auto" />
                    <p className="text-sm font-medium text-slate-300">
                      {t.noFavoritesYet}
                    </p>
                    <p className="text-xs text-slate-500">
                      {t.noFavoritesHint}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {favoriteKeys.map((key) => {
                      const isFull = key.startsWith('full-');
                      let title = key;
                      let subtitle = '';
                      let targetLessonId: LessonId | null = null;
                      let targetStep = 1;

                      if (isFull) {
                        const lId = key.slice(5) as LessonId;
                        const ls = LESSONS.find((l) => l.id === lId);
                        if (ls) {
                          targetLessonId = ls.id;
                          title = translateLessonTitle(ls.id, ls.title, lang);
                          subtitle = t.fullLessonTitle;
                        }
                      } else {
                        const match = key.match(/^(.+)-step(\d+)$/);
                        if (match) {
                          const lId = match[1] as LessonId;
                          const stNum = Number(match[2]);
                          const ls = LESSONS.find((l) => l.id === lId);
                          const st = ls?.steps.find((s) => s.step === stNum);
                          if (ls && st) {
                            targetLessonId = ls.id;
                            targetStep = st.step;
                            title = `${translateLessonTitle(ls.id, ls.title, lang)} — ${translateStepLabel(st.label, lang)}`;
                          }
                        }
                      }

                      return (
                        <div
                          key={key}
                          className="bg-slate-900/80 border border-slate-800 rounded-2xl px-4 py-3 flex items-center justify-between gap-3"
                        >
                          <button
                            onClick={() => {
                              if (targetLessonId) {
                                openExerciseSheet(targetLessonId, targetStep, isFull);
                              }
                            }}
                            className="flex-1 text-left min-w-0 cursor-pointer"
                          >
                            <div className="text-sm font-semibold text-white truncate">{title}</div>
                            {subtitle && (
                              <div className="text-xs text-slate-400 truncate mt-0.5">{subtitle}</div>
                            )}
                          </button>

                          <button
                            onClick={() => {
                              setFavoriteKeys((prev) => {
                                const next = prev.filter((k) => k !== key);
                                localStorage.setItem('soprolab_favorite_keys', JSON.stringify(next));
                                return next;
                              });
                              if (authUser) {
                                void setCloudFavoriteItem(authUser.id, key, false);
                              }
                            }}
                            title="Remover dos favoritos"
                            className="p-2 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-400 hover:bg-rose-500/25 cursor-pointer shrink-0"
                          >
                            <Heart className="w-4 h-4 fill-current" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {homeTab === 'profile' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between px-1">
                  <h2 className="text-lg font-bold text-white">{t.profileTitle}</h2>
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${
                      signedOut
                        ? 'bg-slate-800 border-slate-700 text-slate-400'
                        : offlineMode || !isOnline
                        ? 'bg-amber-500/15 border-amber-500/30 text-amber-300'
                        : 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        signedOut
                          ? 'bg-slate-500'
                          : offlineMode || !isOnline
                          ? 'bg-amber-400'
                          : 'bg-emerald-400'
                      }`}
                    />
                    <span>
                      {signedOut
                        ? t.statusDisconnected
                        : offlineMode
                        ? t.statusOfflineMode
                        : isOnline
                        ? t.statusOnline
                        : t.statusOffline}
                    </span>
                  </span>
                </div>

                <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="relative shrink-0">
                      <input
                        ref={photoInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoSelect}
                        className="hidden"
                      />
                      <button
                        type="button"
                        onClick={() => photoInputRef.current?.click()}
                        title="Alterar foto de perfil"
                        className="w-16 h-16 rounded-2xl bg-indigo-600/20 border border-indigo-500/40 overflow-hidden flex items-center justify-center text-indigo-400 hover:border-indigo-400 transition-colors cursor-pointer"
                      >
                        {profilePhoto ? (
                          <img
                            src={profilePhoto}
                            alt={profileName}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <User className="w-7 h-7" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => photoInputRef.current?.click()}
                        aria-label="Adicionar foto"
                        className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-indigo-600 border-2 border-slate-900 flex items-center justify-center text-white cursor-pointer hover:bg-indigo-500"
                      >
                        <Camera className="w-3 h-3" />
                      </button>
                    </div>

                    <div className="flex-1 min-w-0 space-y-1.5">
                      <label className="block text-xs text-slate-400">{t.studentNameLabel}</label>
                      <input
                        type="text"
                        value={profileName}
                        onChange={(e) => {
                          const val = e.target.value;
                          setProfileName(val);
                          localStorage.setItem('soprolab_profile_name', val);
                          if (authUser) {
                            void upsertCloudProfile(authUser.id, { display_name: val || 'Estudante' });
                          }
                        }}
                        placeholder={t.studentNamePlaceholder}
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-1.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                      {profilePhoto && (
                        <button
                          type="button"
                          onClick={() => {
                            setProfilePhoto(null);
                            localStorage.removeItem('soprolab_profile_photo');
                            if (authUser) {
                              void upsertCloudProfile(authUser.id, { avatar_url: null });
                            }
                          }}
                          className="text-[11px] text-slate-400 hover:text-rose-300 cursor-pointer"
                        >
                          {t.removePhoto}
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-800 space-y-1.5">
                    <div className="text-xs text-slate-400">{t.selectedInstrument}</div>
                    <div className="text-sm font-semibold text-white">
                      {getInstrumentI18n(instrumentId, lang).name}{' '}
                      <span className="text-xs font-normal text-indigo-300">
                        ({getInstrumentI18n(instrumentId, lang).transposition})
                      </span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-800 flex items-center justify-between gap-3">
                    <div>
                      <div className="text-xs font-semibold text-slate-300">{t.savedProgress}</div>
                      <div className="text-xs text-slate-500">
                        {t.completedAndFavorites(completedCount, favoriteKeys.length)}
                      </div>
                    </div>
                    {completedCount > 0 && (
                      <button
                        onClick={() => {
                          setDoneKeys([]);
                          localStorage.removeItem('soprolab_done_keys');
                          if (authUser) {
                            void clearCloudProgress(authUser.id);
                          }
                        }}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 text-xs font-semibold text-rose-300 hover:bg-rose-500/20 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>{t.resetProgress}</span>
                      </button>
                    )}
                  </div>

                  {isSupabaseConfigured && (
                    <div className="pt-3 border-t border-slate-800 space-y-2.5">
                      {recoveryMode ? (
                        <div className="space-y-2 rounded-xl border border-indigo-500/30 bg-indigo-950/40 p-3">
                          <div className="text-xs font-semibold text-indigo-200">
                            {t.setNewPasswordTitle}
                          </div>
                          <input
                            type="password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            placeholder={t.newPasswordPlaceholder}
                            className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                          />
                          {authError && <p className="text-xs text-rose-300">{authError}</p>}
                          <button
                            type="button"
                            disabled={authLoading}
                            onClick={() => void handleUpdatePassword()}
                            className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-xs font-semibold text-white cursor-pointer"
                          >
                            {t.saveNewPassword}
                          </button>
                        </div>
                      ) : authUser ? (
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span className="text-slate-400">{t.syncedAccountLabel}</span>
                            <span className="font-mono text-indigo-300 truncate">{authUser.email}</span>
                          </div>
                          {subscription && (
                            <div className="flex items-center justify-between gap-2 text-xs rounded-xl bg-slate-800/70 px-3 py-2 border border-slate-700/70">
                              <span className="text-slate-300 font-medium">
                                {subscription.plano_id === 'vitalicio'
                                  ? t.lifetimePlan
                                  : t.annualPlan}
                              </span>
                              <span
                                className={`font-semibold ${
                                  subscription.status === 'ativo'
                                    ? 'text-emerald-400'
                                    : 'text-rose-400'
                                }`}
                              >
                                {subscription.status === 'ativo'
                                  ? subscription.data_final
                                    ? t.activeUntil(
                                        new Date(subscription.data_final).toLocaleDateString(
                                          t.dateLocale
                                        )
                                      )
                                    : t.activeLifetime
                                  : subscription.status === 'reembolsado'
                                  ? t.statusRefunded
                                  : t.statusInactive}
                              </span>
                            </div>
                          )}
                          {authMessage && <p className="text-xs text-emerald-300">{authMessage}</p>}
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <div className="text-xs font-semibold text-slate-300">
                            {t.signInToSyncTitle}
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            <input
                              type="email"
                              value={authEmail}
                              onChange={(e) => setAuthEmail(e.target.value)}
                              placeholder={t.emailPlaceholder}
                              className="bg-slate-800 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />
                            <input
                              type="password"
                              value={authPassword}
                              onChange={(e) => setAuthPassword(e.target.value)}
                              placeholder={t.passwordPlaceholder}
                              className="bg-slate-800 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />
                          </div>
                          {authError && (
                            <p className="text-xs text-rose-300">{authError}</p>
                          )}
                          {authMessage && (
                            <p className="text-xs text-emerald-300">{authMessage}</p>
                          )}
                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              disabled={authLoading}
                              onClick={() => void handleAuthSubmit('signin')}
                              className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-xs font-semibold text-white cursor-pointer"
                            >
                              {t.signInBtn}
                            </button>
                            <button
                              type="button"
                              disabled={authLoading}
                              onClick={() => void handleAuthSubmit('signup')}
                              className="px-3.5 py-1.5 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-xs font-semibold text-slate-200 cursor-pointer"
                            >
                              {t.createAccountBtn}
                            </button>
                            <button
                              type="button"
                              disabled={authLoading}
                              onClick={() => void handlePasswordResetRequest()}
                              className="ml-auto text-xs text-indigo-300 hover:text-indigo-200 underline cursor-pointer"
                            >
                              {t.forgotPasswordBtn}
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Modo Offline */}
                  <div className="pt-3 border-t border-slate-800 space-y-2.5">
                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                          {offlineMode ? (
                            <WifiOff className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                          ) : (
                            <CloudOff className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                          )}
                          <span>{t.offlineModeTitle}</span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          {t.offlineModeDesc}
                        </p>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={offlineMode}
                        disabled={offlineDownloading}
                        onClick={() => {
                          if (offlineMode) {
                            handleDisableOfflineMode();
                          } else {
                            void handleEnableOfflineMode();
                          }
                        }}
                        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer disabled:opacity-50 ${
                          offlineMode ? 'bg-amber-500' : 'bg-slate-700'
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            offlineMode ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    </div>

                    <button
                      type="button"
                      disabled={offlineDownloading || !isOnline}
                      onClick={() => void handleEnableOfflineMode()}
                      className="w-full flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl border border-amber-500/35 bg-amber-500/10 hover:bg-amber-500/20 disabled:opacity-50 text-xs font-semibold text-amber-200 transition-colors cursor-pointer"
                    >
                      <Download className={`w-3.5 h-3.5 ${offlineDownloading ? 'animate-bounce' : ''}`} />
                      <span>
                        {offlineDownloading
                          ? t.offlineDownloadingBtn
                          : offlineMode
                          ? t.offlineUpdateBtn
                          : t.offlineEnableBtn}
                      </span>
                    </button>

                    {offlineStatusMsg && (
                      <p className="text-[11px] text-amber-200/90 leading-relaxed">
                        {offlineStatusMsg}
                      </p>
                    )}
                  </div>

                  <div className="pt-3 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <button
                      onClick={() => void handleRefreshApp()}
                      className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-indigo-500/40 bg-indigo-600/20 hover:bg-indigo-600/30 text-xs font-semibold text-indigo-200 transition-colors cursor-pointer"
                    >
                      <RefreshCw className="w-4 h-4" />
                      <span>{t.refreshApp}</span>
                    </button>

                    <button
                      onClick={() => void handleSignOut()}
                      className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-rose-500/40 bg-rose-600/15 hover:bg-rose-600/25 text-xs font-semibold text-rose-200 transition-colors cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>{t.signOut}</span>
                    </button>
                  </div>

                  {signedOut && (
                    <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 flex items-center justify-between gap-3">
                      <span className="text-xs text-amber-200">
                        {t.signedOutLocal}
                      </span>
                      <button
                        onClick={() => setSignedOut(false)}
                        className="px-3 py-1 rounded-lg bg-amber-500 text-slate-950 text-xs font-semibold hover:bg-amber-400 cursor-pointer shrink-0"
                      >
                        {t.signInAgain}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </main>

          {/* Bottom Navigation Bar on Home */}
          <nav className="no-print fixed bottom-0 inset-x-0 z-30 bg-slate-900/95 backdrop-blur-md border-t border-slate-800 px-3 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-2xl">
            <div className="max-w-md mx-auto grid grid-cols-4 gap-1">
              <button
                onClick={() => setHomeTab('folders')}
                className={`flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl text-[11px] font-semibold transition-colors cursor-pointer ${
                  homeTab === 'folders'
                    ? 'text-indigo-400 bg-indigo-500/10'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <FolderOpen className="w-4 h-4" />
                <span>{t.tabLessons}</span>
              </button>

              <button
                onClick={() => setHomeTab('stats')}
                className={`flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl text-[11px] font-semibold transition-colors cursor-pointer ${
                  homeTab === 'stats'
                    ? 'text-indigo-400 bg-indigo-500/10'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <BarChart3 className="w-4 h-4" />
                <span>{t.tabStats}</span>
              </button>

              <button
                onClick={() => setHomeTab('favorites')}
                className={`relative flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl text-[11px] font-semibold transition-colors cursor-pointer ${
                  homeTab === 'favorites'
                    ? 'text-indigo-400 bg-indigo-500/10'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Heart className="w-4 h-4" />
                <span>{t.tabFavorites}</span>
              </button>

              <button
                onClick={() => setHomeTab('profile')}
                className={`flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl text-[11px] font-semibold transition-colors cursor-pointer ${
                  homeTab === 'profile'
                    ? 'text-indigo-400 bg-indigo-500/10'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <User className="w-4 h-4" />
                <span>{t.tabProfile}</span>
              </button>
            </div>
          </nav>
        </>
      )}

      {/* VIEW 2: FOLHA INTEIRA DA PARTITURA */}
      {view === 'sheet' && (
        <main className="flex-1 max-w-5xl w-full mx-auto px-0 sm:px-6 py-2 sm:py-5 pb-36 sm:pb-32 space-y-2.5">
          {/* Top action above sheet: Prática Real + Metrônomo + Notas + Compasso + Concluir */}
          <div className="no-print max-w-[820px] mx-auto w-full px-2 sm:px-0 flex flex-nowrap items-center justify-between sm:justify-end gap-1.5 sm:gap-2">
            <button
              onClick={() => void togglePracticeMode()}
              title={
                practiceMode
                  ? 'Desativar Prática Real (microfone)'
                  : 'Ativar Prática Real: muta as notas e verifica pelo microfone'
              }
              className={`flex-1 sm:flex-none flex items-center justify-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1.5 rounded-xl border text-[11px] sm:text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                practiceMode
                  ? 'bg-indigo-600 border-indigo-500 text-white shadow-sm'
                  : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
              }`}
            >
              {practiceMode ? (
                <Mic className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <MicOff className="w-3.5 h-3.5 shrink-0" />
              )}
              <span className="sm:hidden">{t.practiceShort}</span>
              <span className="hidden sm:inline">{t.practiceFull}</span>
            </button>

            <button
              onClick={() => setMetronomeEnabled((v) => !v)}
              title={metronomeEnabled ? t.bpmOff : t.bpmOn}
              className={`flex-1 sm:flex-none flex items-center justify-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1.5 rounded-xl border text-[11px] sm:text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                metronomeEnabled
                  ? 'bg-indigo-600 border-indigo-500 text-white shadow-sm'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800'
              }`}
            >
              {metronomeEnabled ? (
                <Volume2 className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 shrink-0" />
              )}
              <span>{metronomeEnabled ? t.bpmOn : t.bpmOff}</span>
            </button>

            <button
              onClick={() => setShowNoteNames((v) => !v)}
              className={`flex-1 sm:flex-none flex items-center justify-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1.5 rounded-xl border text-[11px] sm:text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                showNoteNames
                  ? 'bg-indigo-600 border-indigo-500 text-white shadow-sm'
                  : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
              }`}
            >
              <Eye className="w-3.5 h-3.5 shrink-0" />
              <span>{t.notesLabel}</span>
            </button>

            <button
              onClick={toggleSelectMeasureMode}
              title={t.measurePrompt}
              className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                selectMeasureMode
                  ? 'bg-amber-500 border-amber-400 text-slate-950 shadow-sm'
                  : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
              }`}
            >
              <Crosshair className="w-3.5 h-3.5 shrink-0" />
              <span>{selectMeasureMode ? t.measurePrompt : t.measureLabel}</span>
            </button>

            <button
              onClick={handleToggleFavorite}
              title={isFavorited ? t.removeFromFavorites : t.addToFavorites}
              aria-label={isFavorited ? t.removeFromFavorites : t.addToFavorites}
              className={`hidden sm:flex items-center justify-center px-2.5 py-1.5 rounded-xl border text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                isFavorited
                  ? 'bg-rose-600 border-rose-500 text-white shadow-sm'
                  : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${isFavorited ? 'fill-current' : ''}`} />
            </button>

            <button
              onClick={handleMarkDone}
              className={`flex-1 sm:flex-none flex items-center justify-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1.5 rounded-xl border text-[11px] sm:text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                markedDone
                  ? 'bg-emerald-600 border-emerald-500 text-white shadow-sm'
                  : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              <span>{markedDone ? t.doneExclamation : t.finishLabel}</span>
            </button>
          </div>

          {(micError || practiceMode) && (
            <div className="no-print max-w-[820px] mx-auto w-full px-3 sm:px-0">
              {micError ? (
                <div className="rounded-xl border border-rose-500/40 bg-rose-950/70 px-3 py-2 text-xs font-medium text-rose-200">
                  {micError}
                </div>
              ) : isPlaying && wrongFeedback ? (
                <div className="rounded-xl border border-rose-500 bg-rose-600 px-3 py-2 text-xs font-semibold text-white flex items-center justify-between gap-2 shadow-md">
                  <span>
                    {t.wrongNoteToast(
                      translateNoteLabel(wrongFeedback.expected, lang),
                      translateNoteLabel(wrongFeedback.heard, lang)
                    )}
                  </span>
                </div>
              ) : (
                <div className="rounded-xl border border-indigo-500/30 bg-indigo-950/60 px-3 py-1.5 text-xs text-indigo-200 flex items-center gap-2">
                  <Mic className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                  <span>
                    {t.practiceActiveHint}
                  </span>
                </div>
              )}
            </div>
          )}

          {/* Full Sheet Paper */}
          <div
            onClick={selectMeasureMode ? undefined : handleTogglePlay}
            title={
              selectMeasureMode
                ? 'Toque no compasso de onde deseja começar'
                : isPlaying
                ? 'Toque na partitura para parar'
                : 'Toque na partitura para tocar'
            }
            className={`print-sheet max-w-[820px] mx-auto w-full bg-[#fcfbf7] text-slate-900 rounded-none sm:rounded-2xl border-y sm:border border-slate-200/90 shadow-2xl px-1.5 py-4 sm:p-10 flex flex-col justify-between min-h-[85vh] sm:min-h-[960px] transition-shadow cursor-pointer ${
              selectMeasureMode
                ? 'ring-2 ring-amber-400/70'
                : isPlaying
                ? 'ring-2 ring-indigo-500/30'
                : ''
            }`}
          >
            <div>
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 mb-4 px-2 sm:px-0">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-700">
                    <span>{getInstrumentI18n(instrumentId, lang).name}</span>
                    <span>•</span>
                    <span>{getInstrumentI18n(instrumentId, lang).transposition}</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
                    {fullPageView
                      ? translateLessonTitle(currentLesson.id, currentLesson.title, lang)
                      : translateStepLabel(exercise.title, lang)}
                  </h2>
                </div>
              </div>

              {fullPageView ? (
                <FullLessonSheet
                  lessonId={lessonId}
                  instrumentId={instrumentId}
                  isPlaying={isPlaying}
                  activeFullNote={activeFullNote}
                  wrongNoteKeys={wrongNoteKeys}
                  showNoteNames={showNoteNames}
                  lang={lang}
                  autoScroll={autoScroll}
                  selectMode={selectMeasureMode}
                  onMeasureSelect={handleSelectFullMeasure}
                />
              ) : (
                <SheetMusic
                  exercise={exercise}
                  activeNote={activeNote}
                  wrongNoteKeys={wrongNoteKeys}
                  showNoteNames={showNoteNames}
                  lang={lang}
                  autoScroll={autoScroll}
                  selectMode={selectMeasureMode}
                  onMeasureSelect={handleSelectSingleMeasure}
                />
              )}
            </div>
          </div>

          {/* Fixed Bottom Menu (Barra Andante + Home + BPM + Tocar) for Mobile & Desktop */}
          <div className="no-print fixed bottom-0 inset-x-0 z-30 bg-slate-900/95 backdrop-blur-md border-t border-slate-800 px-3 sm:px-6 pt-2 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:pb-2.5 shadow-2xl">
            <div className="max-w-3xl mx-auto space-y-2">
              {/* Barra andante interativa */}
              {(() => {
                const pct =
                  totalPlaybackBeats > 0
                    ? Math.min(100, Math.max(0, (currentBeat / totalPlaybackBeats) * 100))
                    : 0;
                const commitSeek = (targetBeat: number) => {
                  isSeekingRef.current = false;
                  setScrubbingActive(false);
                  if (wasPlayingBeforeSeekRef.current) {
                    wasPlayingBeforeSeekRef.current = false;
                    startPlaybackAt(targetBeat);
                  }
                };
                const positionLabel = fullPageView
                  ? activeFullNote
                    ? `Ex. ${activeFullNote.exerciseIdx + 1} • C.${activeFullNote.measureIdx + 1}`
                    : `${Math.floor(currentBeat)}t`
                  : activeNote
                  ? `C.${activeNote.measureIdx + 1}`
                  : `${Math.floor(currentBeat)}t`;
                return (
                  <div className="flex items-center gap-3 py-1">
                    <span className="font-mono text-xs font-semibold text-indigo-300 min-w-[44px] text-right shrink-0 select-none">
                      {positionLabel}
                    </span>
                    <input
                      type="range"
                      min={0}
                      max={Math.max(1, totalPlaybackBeats)}
                      step={0.05}
                      value={Math.min(currentBeat, totalPlaybackBeats)}
                      aria-label="Posição na partitura"
                      onPointerDown={() => {
                        isSeekingRef.current = true;
                        setScrubbingActive(true);
                        wasPlayingBeforeSeekRef.current = isPlaying;
                        if (isPlaying) {
                          soundEngine.stopPlayback();
                          setIsPlaying(false);
                        }
                      }}
                      onTouchStart={() => {
                        isSeekingRef.current = true;
                        setScrubbingActive(true);
                        wasPlayingBeforeSeekRef.current = isPlaying;
                        if (isPlaying) {
                          soundEngine.stopPlayback();
                          setIsPlaying(false);
                        }
                      }}
                      onInput={(e) => {
                        const nextBeat = Number((e.target as HTMLInputElement).value);
                        setCurrentBeat(nextBeat);
                        highlightNoteAtBeat(nextBeat);
                      }}
                      onChange={(e) => {
                        const nextBeat = Number(e.target.value);
                        setCurrentBeat(nextBeat);
                        highlightNoteAtBeat(nextBeat);
                      }}
                      onPointerUp={(e) => {
                        commitSeek(Number((e.target as HTMLInputElement).value));
                      }}
                      onPointerCancel={(e) => {
                        commitSeek(Number((e.target as HTMLInputElement).value));
                      }}
                      onTouchEnd={(e) => {
                        commitSeek(Number((e.target as HTMLInputElement).value));
                      }}
                      style={{
                        background: `linear-gradient(to right, #6366f1 ${pct}%, #334155 ${pct}%)`,
                      }}
                      className="sonare-scrubber flex-1 h-4 rounded-full appearance-none cursor-pointer touch-none"
                    />
                    <span className="font-mono text-xs text-slate-400 w-10 shrink-0 select-none">
                      {totalPlaybackBeats}t
                    </span>
                  </div>
                );
              })()}

              <div className="flex items-start justify-between gap-2 sm:gap-3">
              <div className="flex flex-col items-center gap-1.5 shrink-0">
                <button
                  onClick={() => {
                    stopAudio();
                    setView('folders');
                  }}
                  title="Início"
                  aria-label="Voltar para o início"
                  className="w-11 h-11 rounded-xl bg-slate-800 hover:bg-slate-700 active:bg-slate-600 border border-slate-700 flex items-center justify-center text-slate-200 cursor-pointer transition-colors"
                >
                  <Home className="w-5 h-5" />
                </button>

                <button
                  onClick={handleToggleFavorite}
                  title={isFavorited ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
                  aria-label={isFavorited ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
                  className={`w-11 h-8 rounded-lg border flex items-center justify-center cursor-pointer transition-colors ${
                    isFavorited
                      ? 'bg-rose-600 border-rose-500 text-white shadow-sm'
                      : 'bg-slate-800 hover:bg-slate-700 active:bg-slate-600 border-slate-700 text-slate-300'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isFavorited ? 'fill-current' : ''}`} />
                </button>
              </div>

              <div className="flex flex-col items-center gap-1.5 shrink-0">
                <div className="flex items-center gap-1.5 bg-slate-800/90 border border-slate-700 rounded-xl px-2.5 py-1.5">
                  <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider shrink-0 select-none">
                    BPM
                  </span>
                  <button
                    onPointerDown={(e) => {
                      e.preventDefault();
                      startBpmHold(-1);
                    }}
                    onPointerUp={stopBpmHold}
                    onPointerLeave={stopBpmHold}
                    onPointerCancel={stopBpmHold}
                    onContextMenu={(e) => e.preventDefault()}
                    aria-label="Diminuir BPM"
                    className="w-8 h-8 rounded-lg bg-slate-700/80 hover:bg-slate-700 active:bg-slate-600 text-white text-sm font-bold cursor-pointer select-none touch-none"
                  >
                    -
                  </button>
                  <span className="font-mono text-sm font-bold w-10 text-center text-white select-none">
                    {bpm}
                  </span>
                  <button
                    onPointerDown={(e) => {
                      e.preventDefault();
                      startBpmHold(1);
                    }}
                    onPointerUp={stopBpmHold}
                    onPointerLeave={stopBpmHold}
                    onPointerCancel={stopBpmHold}
                    onContextMenu={(e) => e.preventDefault()}
                    aria-label="Aumentar BPM"
                    className="w-8 h-8 rounded-lg bg-slate-700/80 hover:bg-slate-700 active:bg-slate-600 text-white text-sm font-bold cursor-pointer select-none touch-none"
                  >
                    +
                  </button>
                </div>

                <div className="flex items-center gap-1.5 w-full">
                  <button
                    onClick={handlePrevExercise}
                    disabled={!canGoPrev}
                    title={t.prevExercise}
                    aria-label={t.prevExercise}
                    className="flex-1 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 active:bg-slate-600 disabled:opacity-35 disabled:pointer-events-none border border-slate-700 flex items-center justify-center text-slate-200 cursor-pointer transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleNextExercise}
                    disabled={!canGoNext}
                    title={t.nextExercise}
                    aria-label={t.nextExercise}
                    className="flex-1 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 active:bg-slate-600 disabled:opacity-35 disabled:pointer-events-none border border-slate-700 flex items-center justify-center text-slate-200 cursor-pointer transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 sm:flex-none flex flex-col gap-1.5">
                <button
                  onClick={handleTogglePlay}
                  className={`w-full sm:min-w-[160px] h-11 flex items-center justify-center gap-2 py-2.5 px-5 rounded-xl font-semibold text-sm transition-all cursor-pointer shadow-md ${
                    isPlaying
                      ? 'bg-rose-600 hover:bg-rose-500 active:bg-rose-500 text-white'
                      : 'bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-500 text-white'
                  }`}
                >
                  {isPlaying ? (
                    <>
                      <Square className="w-4 h-4 fill-current" />
                      <span>{t.stopLabel}</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-current" />
                      <span>{t.playLabel}</span>
                    </>
                  )}
                </button>

                <button
                  onClick={toggleSelectMeasureMode}
                  title={t.measurePrompt}
                  className={`w-full h-8 flex items-center justify-center gap-1.5 px-2.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                    selectMeasureMode
                      ? 'bg-amber-500 border-amber-400 text-slate-950 shadow-sm'
                      : 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700 active:bg-slate-600'
                  }`}
                >
                  <Crosshair className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">
                    {selectMeasureMode ? t.measurePrompt : t.measureLabel}
                  </span>
                </button>
              </div>
              </div>
            </div>
          </div>
        </main>
      )}
    </div>
  );

  if (!isSupabaseConfigured) {
    return appContent;
  }

  return (
    <AuthGate
      loadingInitial={authInitializing}
      isAuthenticated={Boolean(authUser)}
      kickedByOtherDevice={kickedByOtherDevice}
      kickedEmail={authUser?.email ?? null}
      recoveryMode={recoveryMode}
      subscription={subscription}
      lang={lang}
      onLanguageChange={(nextLang) => {
        setLang(nextLang);
        try {
          localStorage.setItem('soprolab_language', nextLang);
        } catch {
          // ignore
        }
      }}
      email={authEmail}
      password={authPassword}
      newPassword={newPassword}
      authLoading={authLoading}
      authError={authError}
      authMessage={authMessage}
      onEmailChange={setAuthEmail}
      onPasswordChange={setAuthPassword}
      onNewPasswordChange={setNewPassword}
      onSignIn={() => void handleAuthSubmit('signin')}
      onReconnectHere={() => void handleReconnectHere()}
      onValidateAccess={(purchaseEmail) => handleValidateAccessRequest(purchaseEmail)}
      onResetPassword={(recoveryEmail) => handlePasswordResetRequest(recoveryEmail)}
      onUpdatePassword={() => void handleUpdatePassword()}
      onSignOut={() => void handleSignOut()}
    >
      {appContent}
    </AuthGate>
  );
}

export default App;
