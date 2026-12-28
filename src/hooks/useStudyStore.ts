import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { useCallback, useEffect, useRef, useState } from 'react';
import { computeNextSm2, getDateKeyOffset, getTodayDateKey } from '../data/curriculum';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../lib/firebase';
import type {
  FlashcardStateRecord,
  MasteryStatus,
  QuizAttemptRecord,
  TopicProgressRecord,
  UserProfileRecord,
} from '../types/study';

const LS_KEY_PROFILE = 'statfield_guest_profile_v1';
const LS_KEY_TOPICS = 'statfield_guest_topics_v1';
const LS_KEY_FLASHCARDS = 'statfield_guest_flashcards_v1';
const LS_KEY_ATTEMPTS = 'statfield_guest_attempts_v1';
const LS_KEY_THEME = 'statfield_theme_v1';

const DEFAULT_PROFILE: UserProfileRecord = {
  displayName: 'Learner',
  streakCount: 0,
  bestStreak: 0,
  lastDailyQuizDate: '',
  totalQuizzesTaken: 0,
  themePreference: 'light',
};

const SAFE_ID_RE = /^[a-zA-Z0-9_-]{1,128}$/;

function sanitizeNotes(value: string): string {
  return value.slice(0, 4000);
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage quota failures in private browsing
  }
}

function applyThemeClass(theme: 'light' | 'dark'): void {
  const root = document.documentElement;
  if (theme === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
}

export function useStudyStore() {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [syncError, setSyncError] = useState<string | null>(null);

  const [profile, setProfile] = useState<UserProfileRecord>(() => {
    const savedTheme = (window.localStorage.getItem(LS_KEY_THEME) as 'light' | 'dark' | null) ?? 'light';
    const stored = readJson<UserProfileRecord>(LS_KEY_PROFILE, DEFAULT_PROFILE);
    return { ...DEFAULT_PROFILE, ...stored, themePreference: savedTheme };
  });

  const [topicProgress, setTopicProgress] = useState<Record<string, TopicProgressRecord>>(() =>
    readJson<Record<string, TopicProgressRecord>>(LS_KEY_TOPICS, {})
  );

  const [flashcardStates, setFlashcardStates] = useState<Record<string, FlashcardStateRecord>>(() =>
    readJson<Record<string, FlashcardStateRecord>>(LS_KEY_FLASHCARDS, {})
  );

  const [quizAttempts, setQuizAttempts] = useState<QuizAttemptRecord[]>(() =>
    readJson<QuizAttemptRecord[]>(LS_KEY_ATTEMPTS, [])
  );

  const topicProgressRef = useRef(topicProgress);
  topicProgressRef.current = topicProgress;
  const profileRef = useRef(profile);
  profileRef.current = profile;
  const flashcardRef = useRef(flashcardStates);
  flashcardRef.current = flashcardStates;
  const attemptsRef = useRef(quizAttempts);
  attemptsRef.current = quizAttempts;

  // Keep DOM dark class synced
  useEffect(() => {
    applyThemeClass(profile.themePreference);
    window.localStorage.setItem(LS_KEY_THEME, profile.themePreference);
  }, [profile.themePreference]);

  // Persist guest data whenever signed out
  useEffect(() => {
    if (!authReady || user) return;
    writeJson(LS_KEY_PROFILE, profile);
  }, [authReady, user, profile]);

  useEffect(() => {
    if (!authReady || user) return;
    writeJson(LS_KEY_TOPICS, topicProgress);
  }, [authReady, user, topicProgress]);

  useEffect(() => {
    if (!authReady || user) return;
    writeJson(LS_KEY_FLASHCARDS, flashcardStates);
  }, [authReady, user, flashcardStates]);

  useEffect(() => {
    if (!authReady || user) return;
    writeJson(LS_KEY_ATTEMPTS, quizAttempts);
  }, [authReady, user, quizAttempts]);

  // Auth listener & Firestore initial hydration
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      setSyncError(null);

      if (!nextUser) {
        setAuthReady(true);
        return;
      }

      setSyncing(true);
      const uid = nextUser.uid;
      try {
        // 1. Load or create user profile
        const profileDocRef = doc(db, 'users', uid);
        const profileSnap = await getDoc(profileDocRef);

        if (profileSnap.exists()) {
          const data = profileSnap.data();
          const loadedTheme = data.themePreference === 'dark' ? 'dark' : 'light';
          setProfile({
            displayName: typeof data.displayName === 'string' ? data.displayName : nextUser.displayName ?? 'Learner',
            streakCount: typeof data.streakCount === 'number' ? data.streakCount : 0,
            bestStreak: typeof data.bestStreak === 'number' ? data.bestStreak : 0,
            lastDailyQuizDate: typeof data.lastDailyQuizDate === 'string' ? data.lastDailyQuizDate : '',
            totalQuizzesTaken: typeof data.totalQuizzesTaken === 'number' ? data.totalQuizzesTaken : 0,
            themePreference: loadedTheme,
          });
        } else {
          // Initialize from any guest local progress
          const guestProfile = readJson<UserProfileRecord>(LS_KEY_PROFILE, DEFAULT_PROFILE);
          const safeName = (nextUser.displayName || guestProfile.displayName || 'Learner').slice(0, 80);
          const savedTheme = (window.localStorage.getItem(LS_KEY_THEME) as 'light' | 'dark' | null) ?? 'light';
          const initialProfile: UserProfileRecord = {
            displayName: safeName,
            streakCount: guestProfile.streakCount ?? 0,
            bestStreak: guestProfile.bestStreak ?? 0,
            lastDailyQuizDate: guestProfile.lastDailyQuizDate ?? '',
            totalQuizzesTaken: guestProfile.totalQuizzesTaken ?? 0,
            themePreference: savedTheme,
          };

          await setDoc(profileDocRef, {
            ownerId: uid,
            displayName: initialProfile.displayName,
            streakCount: initialProfile.streakCount,
            bestStreak: initialProfile.bestStreak,
            lastDailyQuizDate: initialProfile.lastDailyQuizDate,
            totalQuizzesTaken: initialProfile.totalQuizzesTaken,
            themePreference: initialProfile.themePreference,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          setProfile(initialProfile);
        }

        // 2. Load topic progress (bounded + owner-scoped to satisfy hardened rules)
        const tpSnap = await getDocs(
          query(
            collection(db, 'users', uid, 'topicProgress'),
            where('ownerId', '==', uid),
            limit(100)
          )
        );
        const remoteTopics: Record<string, TopicProgressRecord> = {};
        tpSnap.forEach((docSnap) => {
          const d = docSnap.data();
          if (typeof d.topicId === 'string') {
            remoteTopics[d.topicId] = {
              topicId: d.topicId,
              status: d.status === 'mastered' || d.status === 'reviewing' ? d.status : 'not_started',
              bookmarked: Boolean(d.bookmarked),
              readComplete: Boolean(d.readComplete),
              bestQuizScore: typeof d.bestQuizScore === 'number' ? d.bestQuizScore : 0,
              attemptsCount: typeof d.attemptsCount === 'number' ? d.attemptsCount : 0,
              notes: typeof d.notes === 'string' ? d.notes : '',
              updatedAtMs: d.updatedAt?.toMillis?.() ?? Date.now(),
            };
          }
        });

        // 3. Load flashcard states (bounded + owner-scoped)
        const fcSnap = await getDocs(
          query(
            collection(db, 'users', uid, 'flashcards'),
            where('ownerId', '==', uid),
            limit(200)
          )
        );
        const remoteCards: Record<string, FlashcardStateRecord> = {};
        fcSnap.forEach((docSnap) => {
          const d = docSnap.data();
          if (typeof d.cardId === 'string') {
            remoteCards[d.cardId] = {
              cardId: d.cardId,
              topicId: typeof d.topicId === 'string' ? d.topicId : '',
              intervalDays: typeof d.intervalDays === 'number' ? d.intervalDays : 1,
              easeFactor: typeof d.easeFactor === 'number' ? d.easeFactor : 2.5,
              repetitions: typeof d.repetitions === 'number' ? d.repetitions : 0,
              nextReviewDate: typeof d.nextReviewDate === 'string' ? d.nextReviewDate : getTodayDateKey(),
              lastRating: (d.lastRating >= 1 && d.lastRating <= 4 ? d.lastRating : 3) as 1 | 2 | 3 | 4,
              updatedAtMs: d.updatedAt?.toMillis?.() ?? Date.now(),
            };
          }
        });

        // 4. Load quiz attempts (bounded recent 50, owner-scoped, sorted client-side)
        const qaSnap = await getDocs(
          query(
            collection(db, 'users', uid, 'quizAttempts'),
            where('ownerId', '==', uid),
            limit(50)
          )
        );
        const remoteAttempts: QuizAttemptRecord[] = [];
        qaSnap.forEach((docSnap) => {
          const d = docSnap.data();
          remoteAttempts.push({
            id: docSnap.id,
            mode: d.mode === 'daily' || d.mode === 'chapter' ? d.mode : 'topic',
            dateKey: typeof d.dateKey === 'string' ? d.dateKey : getTodayDateKey(),
            scopeLabel: typeof d.scopeLabel === 'string' ? d.scopeLabel : 'Quiz',
            score: typeof d.score === 'number' ? d.score : 0,
            total: typeof d.total === 'number' ? d.total : 0,
            accuracy: typeof d.accuracy === 'number' ? d.accuracy : 0,
            weakTopicIds: Array.isArray(d.weakTopicIds) ? d.weakTopicIds : [],
            completedAtMs: d.completedAt?.toMillis?.() ?? Date.now(),
          });
        });
        remoteAttempts.sort((a, b) => b.completedAtMs - a.completedAtMs);

        // If user just created a fresh account and has guest local items, migrate once cleanly
        const hasRemoteData =
          Object.keys(remoteTopics).length > 0 ||
          Object.keys(remoteCards).length > 0 ||
          remoteAttempts.length > 0;

        if (!hasRemoteData && !profileSnap.exists()) {
          const localTopics = readJson<Record<string, TopicProgressRecord>>(LS_KEY_TOPICS, {});
          const localCards = readJson<Record<string, FlashcardStateRecord>>(LS_KEY_FLASHCARDS, {});
          const batch = writeBatch(db);
          let writes = 0;

          for (const rec of Object.values(localTopics).slice(0, 40)) {
            if (!SAFE_ID_RE.test(rec.topicId)) continue;
            batch.set(doc(db, 'users', uid, 'topicProgress', rec.topicId), {
              ownerId: uid,
              topicId: rec.topicId,
              status: rec.status,
              bookmarked: rec.bookmarked,
              readComplete: rec.readComplete,
              bestQuizScore: rec.bestQuizScore,
              attemptsCount: rec.attemptsCount,
              notes: sanitizeNotes(rec.notes),
              updatedAt: serverTimestamp(),
            });
            remoteTopics[rec.topicId] = rec;
            writes++;
          }
          for (const rec of Object.values(localCards).slice(0, 80)) {
            if (!SAFE_ID_RE.test(rec.cardId)) continue;
            batch.set(doc(db, 'users', uid, 'flashcards', rec.cardId), {
              ownerId: uid,
              cardId: rec.cardId,
              topicId: rec.topicId,
              intervalDays: rec.intervalDays,
              easeFactor: rec.easeFactor,
              repetitions: rec.repetitions,
              nextReviewDate: rec.nextReviewDate,
              lastRating: rec.lastRating,
              updatedAt: serverTimestamp(),
            });
            remoteCards[rec.cardId] = rec;
            writes++;
          }
          if (writes > 0) {
            await batch.commit();
          }
        }

        setTopicProgress(remoteTopics);
        setFlashcardStates(remoteCards);
        setQuizAttempts(remoteAttempts);
      } catch (err) {
        setSyncError('Cloud sync could not load right now. Changes remain active locally.');
        try {
          handleFirestoreError(err, OperationType.GET, `users/${uid}`);
        } catch {
          // logged structured error above without locking user out of studying
        }
      } finally {
        setSyncing(false);
        setAuthReady(true);
      }
    });

    return () => unsub();
  }, []);

  const signInWithGoogle = useCallback(async () => {
    setSyncError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setSyncError('Sign-in was canceled or blocked. You can keep studying locally.');
      console.error('Google sign-in error:', err);
    }
  }, []);

  const logOut = useCallback(async () => {
    try {
      await signOut(auth);
      setTopicProgress(readJson<Record<string, TopicProgressRecord>>(LS_KEY_TOPICS, {}));
      setFlashcardStates(readJson<Record<string, FlashcardStateRecord>>(LS_KEY_FLASHCARDS, {}));
      setQuizAttempts(readJson<QuizAttemptRecord[]>(LS_KEY_ATTEMPTS, []));
      setProfile((prev) => ({
        ...readJson<UserProfileRecord>(LS_KEY_PROFILE, DEFAULT_PROFILE),
        themePreference: prev.themePreference,
      }));
    } catch (err) {
      console.error('Sign out error:', err);
    }
  }, []);

  const toggleTheme = useCallback(async () => {
    const nextTheme: 'light' | 'dark' = profileRef.current.themePreference === 'dark' ? 'light' : 'dark';
    setProfile((prev) => ({ ...prev, themePreference: nextTheme }));

    const uid = auth.currentUser?.uid;
    if (!uid) return;
    try {
      await updateDoc(doc(db, 'users', uid), {
        themePreference: nextTheme,
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `users/${uid}`);
    }
  }, []);

  const updateTopicProgress = useCallback(
    async (
      topicId: string,
      patch: Partial<{
        status: MasteryStatus;
        bookmarked: boolean;
        readComplete: boolean;
        bestQuizScore: number;
        attemptsCount: number;
        notes: string;
      }>
    ) => {
      if (!SAFE_ID_RE.test(topicId)) return;
      const existing = topicProgressRef.current[topicId];
      const next: TopicProgressRecord = {
        topicId,
        status: patch.status ?? existing?.status ?? 'not_started',
        bookmarked: patch.bookmarked ?? existing?.bookmarked ?? false,
        readComplete: patch.readComplete ?? existing?.readComplete ?? false,
        bestQuizScore: patch.bestQuizScore ?? existing?.bestQuizScore ?? 0,
        attemptsCount: patch.attemptsCount ?? existing?.attemptsCount ?? 0,
        notes: sanitizeNotes(patch.notes ?? existing?.notes ?? ''),
        updatedAtMs: Date.now(),
      };

      setTopicProgress((prev) => ({ ...prev, [topicId]: next }));

      const uid = auth.currentUser?.uid;
      if (!uid) return;
      const path = `users/${uid}/topicProgress/${topicId}`;
      try {
        await setDoc(doc(db, 'users', uid, 'topicProgress', topicId), {
          ownerId: uid,
          topicId: next.topicId,
          status: next.status,
          bookmarked: next.bookmarked,
          readComplete: next.readComplete,
          bestQuizScore: next.bestQuizScore,
          attemptsCount: next.attemptsCount,
          notes: next.notes,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, path);
      }
    },
    []
  );

  const reviewFlashcard = useCallback(
    async (cardId: string, topicId: string, rating: 1 | 2 | 3 | 4) => {
      if (!SAFE_ID_RE.test(cardId) || !SAFE_ID_RE.test(topicId)) return;
      const prev = flashcardRef.current[cardId];
      const sm2 = computeNextSm2(prev, rating);
      const next: FlashcardStateRecord = {
        cardId,
        topicId,
        intervalDays: sm2.intervalDays,
        easeFactor: sm2.easeFactor,
        repetitions: sm2.repetitions,
        nextReviewDate: sm2.nextReviewDate,
        lastRating: rating,
        updatedAtMs: Date.now(),
      };

      setFlashcardStates((old) => ({ ...old, [cardId]: next }));

      const uid = auth.currentUser?.uid;
      if (!uid) return;
      const path = `users/${uid}/flashcards/${cardId}`;
      try {
        await setDoc(doc(db, 'users', uid, 'flashcards', cardId), {
          ownerId: uid,
          cardId: next.cardId,
          topicId: next.topicId,
          intervalDays: next.intervalDays,
          easeFactor: next.easeFactor,
          repetitions: next.repetitions,
          nextReviewDate: next.nextReviewDate,
          lastRating: next.lastRating,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, path);
      }
    },
    []
  );

  const recordQuizAttempt = useCallback(
    async (input: {
      mode: 'daily' | 'chapter' | 'topic';
      scopeLabel: string;
      score: number;
      total: number;
      weakTopicIds: string[];
      perTopicAccuracy: Record<string, number>;
    }) => {
      const todayKey = getTodayDateKey();
      const yesterdayKey = getDateKeyOffset(-1);
      const accuracy = input.total > 0 ? Math.round((input.score / input.total) * 100) : 0;
      const attemptId = `qa_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      const uniqueWeak = Array.from(new Set(input.weakTopicIds.filter((id) => SAFE_ID_RE.test(id)))).slice(0, 20);

      const newAttempt: QuizAttemptRecord = {
        id: attemptId,
        mode: input.mode,
        dateKey: todayKey,
        scopeLabel: input.scopeLabel.slice(0, 100),
        score: input.score,
        total: input.total,
        accuracy,
        weakTopicIds: uniqueWeak,
        completedAtMs: Date.now(),
      };

      // Compute updated streak
      const cur = profileRef.current;
      let nextStreak = cur.streakCount;
      let nextLastDaily = cur.lastDailyQuizDate;

      if (input.mode === 'daily') {
        if (cur.lastDailyQuizDate === todayKey) {
          nextStreak = Math.max(1, cur.streakCount);
        } else if (cur.lastDailyQuizDate === yesterdayKey) {
          nextStreak = cur.streakCount + 1;
        } else {
          nextStreak = 1;
        }
        nextLastDaily = todayKey;
      }

      const nextBestStreak = Math.max(cur.bestStreak, nextStreak);
      const nextTotalQuizzes = cur.totalQuizzesTaken + 1;

      setQuizAttempts((prev) => [newAttempt, ...prev].slice(0, 50));
      setProfile((prev) => ({
        ...prev,
        streakCount: nextStreak,
        bestStreak: nextBestStreak,
        lastDailyQuizDate: nextLastDaily,
        totalQuizzesTaken: nextTotalQuizzes,
      }));

      // Update per-topic quiz metrics optimistically
      const topicUpdates: TopicProgressRecord[] = [];
      for (const [topicId, acc] of Object.entries(input.perTopicAccuracy)) {
        if (!SAFE_ID_RE.test(topicId)) continue;
        const existing = topicProgressRef.current[topicId];
        const nextBest = Math.max(existing?.bestQuizScore ?? 0, acc);
        const nextStatus: MasteryStatus =
          existing?.status === 'mastered'
            ? 'mastered'
            : acc >= 80 && existing?.readComplete
            ? 'mastered'
            : 'reviewing';
        topicUpdates.push({
          topicId,
          status: nextStatus,
          bookmarked: existing?.bookmarked ?? false,
          readComplete: existing?.readComplete ?? false,
          bestQuizScore: nextBest,
          attemptsCount: (existing?.attemptsCount ?? 0) + 1,
          notes: existing?.notes ?? '',
          updatedAtMs: Date.now(),
        });
      }

      if (topicUpdates.length > 0) {
        setTopicProgress((prev) => {
          const copy = { ...prev };
          for (const rec of topicUpdates) copy[rec.topicId] = rec;
          return copy;
        });
      }

      const uid = auth.currentUser?.uid;
      if (!uid) return;
      try {
        const batch = writeBatch(db);
        batch.set(doc(db, 'users', uid, 'quizAttempts', attemptId), {
          ownerId: uid,
          mode: newAttempt.mode,
          dateKey: newAttempt.dateKey,
          scopeLabel: newAttempt.scopeLabel,
          score: newAttempt.score,
          total: newAttempt.total,
          accuracy: newAttempt.accuracy,
          weakTopicIds: newAttempt.weakTopicIds,
          completedAt: serverTimestamp(),
        });

        batch.update(doc(db, 'users', uid), {
          streakCount: nextStreak,
          bestStreak: nextBestStreak,
          lastDailyQuizDate: nextLastDaily,
          totalQuizzesTaken: nextTotalQuizzes,
          updatedAt: serverTimestamp(),
        });

        for (const rec of topicUpdates) {
          batch.set(doc(db, 'users', uid, 'topicProgress', rec.topicId), {
            ownerId: uid,
            topicId: rec.topicId,
            status: rec.status,
            bookmarked: rec.bookmarked,
            readComplete: rec.readComplete,
            bestQuizScore: rec.bestQuizScore,
            attemptsCount: rec.attemptsCount,
            notes: sanitizeNotes(rec.notes),
            updatedAt: serverTimestamp(),
          });
        }

        await batch.commit();
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `users/${uid}/quizAttempts/${attemptId}`);
      }
    },
    []
  );

  return {
    user,
    authReady,
    syncing,
    syncError,
    profile,
    topicProgress,
    flashcardStates,
    quizAttempts,
    signInWithGoogle,
    logOut,
    toggleTheme,
    updateTopicProgress,
    reviewFlashcard,
    recordQuizAttempt,
  };
}
