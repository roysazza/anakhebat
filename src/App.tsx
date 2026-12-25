import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  limit,
  onSnapshot,
  query,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  Baby,
  BookOpen,
  CalendarDays,
  CheckSquare,
  ChevronRight,
  Gamepad2,
  Globe,
  GraduationCap,
  Home,
  Images,
  Layers,
  LineChart,
  LogOut,
  Menu,
  MessageCircleHeart,
  Package,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Utensils,
  X,
} from 'lucide-react';
import {
  auth,
  db,
  handleFirestoreError,
  OperationType,
  serverTimestamp,
  signInWithGoogle,
  signOutUser,
} from './firebase';
import type {
  AccessMode,
  AgeStageId,
  ChecklistProgress,
  ChecklistStatus,
  ChildProfile,
  DailyLog,
  DigitalProduct,
  GameScore,
  GrowthRecord,
  MainTab,
  SavedPoster,
  UserRole,
} from './types';
import { DEFAULT_DIGITAL_PRODUCTS } from './data/defaultProducts';
import { MILESTONE_BRACKETS } from './data/milestoneChecklistData';
import {
  DALIL_PILIHAN_LIST,
  DOA_HARIAN_LIST,
  SURAH_PENDEK_LIST,
} from './data/islamicCurriculumData';
import { DAILY_NUTRITION_CHECKLIST, evaluateGrowthStatus } from './data/nutritionAndWhoData';
import { WelcomePanel } from './components/WelcomePanel';
import { StimulationSection } from './components/StimulationSection';
import { ChecklistSection } from './components/ChecklistSection';
import { IslamicCurriculumSection } from './components/IslamicCurriculumSection';
import { WorldCurriculumSection } from './components/WorldCurriculumSection';
import { DuniaBelajarSection } from './components/DuniaBelajarSection';
import { YearlyScheduleSection } from './components/YearlyScheduleSection';
import { ActivityCardsSection } from './components/ActivityCardsSection';
import { GrowthChartSection } from './components/GrowthChartSection';
import { NutritionSection } from './components/NutritionSection';
import { TantrumDialogSection } from './components/TantrumDialogSection';
import { KidsGamesSection } from './components/KidsGamesSection';
import { LayeredStudioSection } from './components/LayeredStudioSection';
import { ProductsAndAdminSection } from './components/ProductsAndAdminSection';

const BOOTSTRAP_ADMIN_EMAIL = 'roysqaribillamhu@gmail.com';
const LOCAL_STORAGE_KEY = 'momdadpintar_local_workspace_v1';

const AGE_STAGE_OPTIONS: { id: AgeStageId; label: string }[] = [
  { id: '0-6m', label: '0–6 Bulan' },
  { id: '6-12m', label: '6–12 Bulan' },
  { id: '1-2y', label: '1–2 Tahun' },
  { id: '2-3y', label: '2–3 Tahun' },
  { id: '3-4y', label: '3–4 Tahun' },
  { id: '4-5y', label: '4–5 Tahun' },
  { id: '5-6y', label: '5–6 Tahun' },
];

function sanitizeDocId(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 120) || 'item';
}

function getTodayDateString(): string {
  return new Date().toISOString().slice(0, 10);
}

interface LocalWorkspaceState {
  children: ChildProfile[];
  activeChildId: string;
  growthRecords: Record<string, GrowthRecord[]>;
  checklistProgress: Record<string, Record<string, ChecklistStatus>>;
  dailyLogs: Record<string, DailyLog>;
  gameScores: Record<string, GameScore>;
  savedPosters: SavedPoster[];
  customProducts: DigitalProduct[];
}

const DEFAULT_LOCAL_STATE: LocalWorkspaceState = {
  children: [],
  activeChildId: '',
  growthRecords: {},
  checklistProgress: {},
  dailyLogs: {},
  gameScores: {},
  savedPosters: [],
  customProducts: [],
};

function readLocalWorkspace(): LocalWorkspaceState {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return DEFAULT_LOCAL_STATE;
    return { ...DEFAULT_LOCAL_STATE, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_LOCAL_STATE;
  }
}

export default function App() {
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [userDocReady, setUserDocReady] = useState(false);
  const [isFirestoreAdmin, setIsFirestoreAdmin] = useState(false);

  const [enteredApp, setEnteredApp] = useState(false);
  const [accessMode, setAccessMode] = useState<AccessMode>('ANAKHEBAT');
  const [adminToken, setAdminToken] = useState<string>(() => {
    try {
      return sessionStorage.getItem('momdadpintar_admin_token') || '';
    } catch {
      return '';
    }
  });
  const [activeTab, setActiveTab] = useState<MainTab>('beranda');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [catalogCategory, setCatalogCategory] = useState<'semua' | 'tumbuh' | 'kurikulum' | 'main' | 'keluarga'>('semua');
  const [catalogSearch, setCatalogSearch] = useState('');

  // Cloud state
  const [cloudChildren, setCloudChildren] = useState<ChildProfile[]>([]);
  const [activeChildId, setActiveChildId] = useState<string>('');
  const [cloudGrowthRecords, setCloudGrowthRecords] = useState<GrowthRecord[]>([]);
  const [cloudChecklistDocs, setCloudChecklistDocs] = useState<ChecklistProgress[]>([]);
  const [cloudDailyLog, setCloudDailyLog] = useState<DailyLog | null>(null);
  const [cloudGameScores, setCloudGameScores] = useState<Record<string, GameScore>>({});
  const [cloudPosters, setCloudPosters] = useState<SavedPoster[]>([]);
  const [cloudProducts, setCloudProducts] = useState<DigitalProduct[]>([]);

  // Local fallback state (for immediate play/preview before Google sign-in)
  const [localState, setLocalState] = useState<LocalWorkspaceState>(() => readLocalWorkspace());

  // Child modal state
  const [showChildModal, setShowChildModal] = useState(false);
  const [childName, setChildName] = useState('');
  const [childBirthDate, setChildBirthDate] = useState('2024-06-15');
  const [childGender, setChildGender] = useState<'L' | 'P'>('L');
  const [childAgeStage, setChildAgeStage] = useState<AgeStageId>('1-2y');
  const [childNotes, setChildNotes] = useState('');
  const [savingChild, setSavingChild] = useState(false);
  const [childFormError, setChildFormError] = useState('');

  // Persist local workspace changes
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(localState));
    } catch {
      // Ignore storage quota errors
    }
  }, [localState]);

  const isCloudAdmin = Boolean(
    firebaseUser &&
      firebaseUser.emailVerified &&
      (firebaseUser.email === BOOTSTRAP_ADMIN_EMAIL || isFirestoreAdmin)
  );

  const isCloudActive = Boolean(authReady && firebaseUser && firebaseUser.emailVerified && userDocReady);

  // 1. Auth Listener & User Document Bootstrap
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      setAuthReady(true);
      setUserDocReady(false);
      setIsFirestoreAdmin(false);

      if (!user || !user.emailVerified) {
        return;
      }

      try {
        // Check admin marker doc
        try {
          const adminSnap = await getDoc(doc(db, 'admins', user.uid));
          setIsFirestoreAdmin(adminSnap.exists());
        } catch {
          setIsFirestoreAdmin(false);
        }

        const userRef = doc(db, 'users', user.uid);
        const snap = await getDoc(userRef);
        const isBootstrapAdmin = user.email === BOOTSTRAP_ADMIN_EMAIL;
        const targetRole: UserRole = isBootstrapAdmin ? 'admin' : 'parent';

        if (!snap.exists()) {
          await setDoc(userRef, {
            uid: user.uid,
            displayName: (user.displayName || user.email || 'Orang Tua Hebat').slice(0, 100),
            role: targetRole,
            accessMode: accessMode,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        } else {
          const data = snap.data();
          if (data?.activeChildId && typeof data.activeChildId === 'string') {
            setActiveChildId(data.activeChildId);
          }
          if (data?.accessMode === 'AZZA123' || data?.accessMode === 'ANAKHEBAT') {
            setAccessMode(data.accessMode);
          }
        }
        setUserDocReady(true);
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `users/${user.uid}`);
      }
    });
    return () => unsub();
  }, []);

  // 2. Listen to Children Subcollection
  useEffect(() => {
    if (!isCloudActive || !firebaseUser) {
      setCloudChildren([]);
      return;
    }
    const q = query(
      collection(db, 'users', firebaseUser.uid, 'children'),
      where('ownerId', '==', firebaseUser.uid),
      limit(20)
    );
    const unsub = onSnapshot(
      q,
      (snap) => {
        const list: ChildProfile[] = snap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<ChildProfile, 'id'>),
        }));
        setCloudChildren(list);
        setActiveChildId((prev) => {
          if (prev && list.some((c) => c.id === prev)) return prev;
          return list[0]?.id || '';
        });
      },
      (err) => {
        handleFirestoreError(err, OperationType.LIST, `users/${firebaseUser.uid}/children`);
      }
    );
    return () => unsub();
  }, [isCloudActive, firebaseUser]);

  const effectiveChildren = isCloudActive ? cloudChildren : localState.children;
  const effectiveActiveChildId = isCloudActive ? activeChildId : localState.activeChildId;
  const activeChild = useMemo(
    () =>
      effectiveChildren.find((c) => c.id === effectiveActiveChildId) ??
      effectiveChildren[0] ??
      null,
    [effectiveChildren, effectiveActiveChildId]
  );

  // 3. Listen to Child Subcollections (growthRecords, checklistProgress, dailyLogs)
  const todayStr = getTodayDateString();
  const todayLogId = `log_${todayStr}`;

  useEffect(() => {
    if (!isCloudActive || !firebaseUser || !activeChild) {
      setCloudGrowthRecords([]);
      setCloudChecklistDocs([]);
      setCloudDailyLog(null);
      return;
    }

    const childPath = `users/${firebaseUser.uid}/children/${activeChild.id}`;

    const qGrowth = query(
      collection(db, `${childPath}/growthRecords`),
      where('ownerId', '==', firebaseUser.uid),
      limit(100)
    );
    const unsubGrowth = onSnapshot(
      qGrowth,
      (snap) => {
        setCloudGrowthRecords(
          snap.docs.map((d) => ({
            id: d.id,
            ...(d.data() as Omit<GrowthRecord, 'id'>),
          }))
        );
      },
      (err) => handleFirestoreError(err, OperationType.LIST, `${childPath}/growthRecords`)
    );

    const qChecklist = query(
      collection(db, `${childPath}/checklistProgress`),
      where('ownerId', '==', firebaseUser.uid),
      limit(300)
    );
    const unsubChecklist = onSnapshot(
      qChecklist,
      (snap) => {
        setCloudChecklistDocs(
          snap.docs.map((d) => ({
            id: d.id,
            ...(d.data() as Omit<ChecklistProgress, 'id'>),
          }))
        );
      },
      (err) => handleFirestoreError(err, OperationType.LIST, `${childPath}/checklistProgress`)
    );

    const qDaily = query(
      collection(db, `${childPath}/dailyLogs`),
      where('ownerId', '==', firebaseUser.uid),
      limit(15)
    );
    const unsubDaily = onSnapshot(
      qDaily,
      (snap) => {
        const found = snap.docs.find((d) => d.id === todayLogId);
        if (found) {
          setCloudDailyLog({ id: found.id, ...(found.data() as Omit<DailyLog, 'id'>) });
        } else {
          setCloudDailyLog(null);
        }
      },
      (err) => handleFirestoreError(err, OperationType.LIST, `${childPath}/dailyLogs`)
    );

    return () => {
      unsubGrowth();
      unsubChecklist();
      unsubDaily();
    };
  }, [isCloudActive, firebaseUser, activeChild, todayLogId]);

  // 4. Listen to User-level Game Scores & Saved Posters
  useEffect(() => {
    if (!isCloudActive || !firebaseUser) {
      setCloudGameScores({});
      setCloudPosters([]);
      return;
    }

    const qGames = query(
      collection(db, 'users', firebaseUser.uid, 'gameScores'),
      where('ownerId', '==', firebaseUser.uid),
      limit(20)
    );
    const unsubGames = onSnapshot(
      qGames,
      (snap) => {
        const map: Record<string, GameScore> = {};
        snap.docs.forEach((d) => {
          const data = d.data() as Omit<GameScore, 'id'>;
          map[data.gameKey] = { id: d.id, ...data };
        });
        setCloudGameScores(map);
      },
      (err) => handleFirestoreError(err, OperationType.LIST, `users/${firebaseUser.uid}/gameScores`)
    );

    const qPosters = query(
      collection(db, 'users', firebaseUser.uid, 'savedPosters'),
      where('ownerId', '==', firebaseUser.uid),
      limit(30)
    );
    const unsubPosters = onSnapshot(
      qPosters,
      (snap) => {
        setCloudPosters(
          snap.docs.map((d) => ({
            id: d.id,
            ...(d.data() as Omit<SavedPoster, 'id'>),
          }))
        );
      },
      (err) => handleFirestoreError(err, OperationType.LIST, `users/${firebaseUser.uid}/savedPosters`)
    );

    return () => {
      unsubGames();
      unsubPosters();
    };
  }, [isCloudActive, firebaseUser]);

  // 5. Listen to Digital Products Catalog (Scoped cleanly for public vs admin)
  useEffect(() => {
    if (!authReady) return;
    const productsQuery = isCloudAdmin
      ? query(collection(db, 'digitalProducts'), limit(50))
      : query(collection(db, 'digitalProducts'), where('isPublished', '==', true), limit(50));

    const unsub = onSnapshot(
      productsQuery,
      (snap) => {
        setCloudProducts(
          snap.docs.map((d) => ({
            id: d.id,
            ...(d.data() as Omit<DigitalProduct, 'id'>),
          }))
        );
      },
      (err) => {
        handleFirestoreError(err, OperationType.LIST, 'digitalProducts');
      }
    );
    return () => unsub();
  }, [authReady, isCloudAdmin]);

  // Derived active child maps
  const checklistMap = useMemo(() => {
    if (isCloudActive) {
      const map: Record<string, ChecklistStatus> = {};
      cloudChecklistDocs.forEach((docItem) => {
        map[docItem.itemKey] = docItem.status;
      });
      return map;
    }
    return activeChild ? localState.checklistProgress[activeChild.id] || {} : {};
  }, [isCloudActive, cloudChecklistDocs, activeChild, localState.checklistProgress]);

  const growthRecords = useMemo(() => {
    if (isCloudActive) return cloudGrowthRecords;
    return activeChild ? localState.growthRecords[activeChild.id] || [] : [];
  }, [isCloudActive, cloudGrowthRecords, activeChild, localState.growthRecords]);

  const dailyLog = useMemo(() => {
    if (isCloudActive) return cloudDailyLog;
    if (!activeChild) return null;
    return localState.dailyLogs[`${activeChild.id}_${todayStr}`] || null;
  }, [isCloudActive, cloudDailyLog, activeChild, localState.dailyLogs, todayStr]);

  const completedPlayIds = dailyLog?.completedPlayIds || [];
  const completedMealIds = dailyLog?.completedMealIds || [];
  const gameScores = isCloudActive ? cloudGameScores : localState.gameScores;
  const savedPosters = isCloudActive ? cloudPosters : localState.savedPosters;

  const allProducts = useMemo(() => {
    const merged = [...DEFAULT_DIGITAL_PRODUCTS, ...cloudProducts, ...localState.customProducts];
    const seen = new Set<string>();
    return merged.filter((p) => {
      if (seen.has(p.id)) return false;
      seen.add(p.id);
      return true;
    });
  }, [cloudProducts, localState.customProducts]);

  // Dashboard metrics
  const dashboardStats = useMemo(() => {
    const sortedGrowth = [...growthRecords].sort((a, b) => a.ageMonths - b.ageMonths);
    const latestGrowth = sortedGrowth[sortedGrowth.length - 1] ?? null;
    const growthEval =
      latestGrowth && activeChild
        ? evaluateGrowthStatus(
            activeChild.gender,
            latestGrowth.ageMonths,
            latestGrowth.weightKg,
            latestGrowth.heightCm
          )
        : null;

    const allMilestoneItems = MILESTONE_BRACKETS.flatMap((b) => b.aspects.flatMap((a) => a.items));
    const milestoneDone = allMilestoneItems.filter((item) => checklistMap[item.id] === 'done').length;
    const milestonePct =
      allMilestoneItems.length > 0 ? Math.round((milestoneDone / allMilestoneItems.length) * 100) : 0;

    const islamiKeys = [
      ...DOA_HARIAN_LIST.map((d) => d.id),
      ...DALIL_PILIHAN_LIST.map((d) => d.id),
      ...SURAH_PENDEK_LIST.map((s) => s.id),
    ];
    const islamiMastered = islamiKeys.filter((k) => checklistMap[k] === 'mastered').length;

    const mealDone = DAILY_NUTRITION_CHECKLIST.filter((m) => completedMealIds.includes(m.id)).length;

    return {
      latestGrowth,
      growthEval,
      milestoneDone,
      milestoneTotal: allMilestoneItems.length,
      milestonePct,
      islamiMastered,
      islamiTotal: islamiKeys.length,
      mealDone,
      mealTotal: DAILY_NUTRITION_CHECKLIST.length,
      playDoneCount: completedPlayIds.length,
    };
  }, [growthRecords, activeChild, checklistMap, completedMealIds, completedPlayIds]);

  // Handlers
  const handleGoogleSignIn = async () => {
    await signInWithGoogle();
  };

  const updateAdminToken = (token: string) => {
    setAdminToken(token);
    try {
      if (token) {
        sessionStorage.setItem('momdadpintar_admin_token', token);
      } else {
        sessionStorage.removeItem('momdadpintar_admin_token');
      }
    } catch {
      // Ignore storage errors
    }
  };

  const handleEnterApp = async (mode: AccessMode, _role: UserRole, token?: string) => {
    setAccessMode(mode);
    if (mode === 'AZZA123' && token) {
      updateAdminToken(token);
    } else if (mode !== 'AZZA123') {
      updateAdminToken('');
    }
    setEnteredApp(true);
    setActiveTab(mode === 'AZZA123' ? 'admin' : 'beranda');

    if (isCloudActive && firebaseUser) {
      try {
        await updateDoc(doc(db, 'users', firebaseUser.uid), {
          accessMode: mode,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `users/${firebaseUser.uid}`);
      }
    }
  };

  const handleAddChild = async (e: React.FormEvent) => {
    e.preventDefault();
    setChildFormError('');
    if (!childName.trim()) {
      setChildFormError('Nama panggilan anak wajib diisi.');
      return;
    }

    setSavingChild(true);
    try {
      const childId = `child_${Date.now()}`;
      if (isCloudActive && firebaseUser) {
        const childRef = doc(db, 'users', firebaseUser.uid, 'children', childId);
        const payload: Record<string, unknown> = {
          ownerId: firebaseUser.uid,
          name: childName.trim().slice(0, 80),
          birthDate: childBirthDate,
          gender: childGender,
          ageStage: childAgeStage,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
        if (childNotes.trim()) {
          payload.notes = childNotes.trim().slice(0, 500);
        }
        await setDoc(childRef, payload);
        await updateDoc(doc(db, 'users', firebaseUser.uid), {
          activeChildId: childId,
          updatedAt: serverTimestamp(),
        });
        setActiveChildId(childId);
      } else {
        const newChild: ChildProfile = {
          id: childId,
          ownerId: 'local_parent',
          name: childName.trim().slice(0, 80),
          birthDate: childBirthDate,
          gender: childGender,
          ageStage: childAgeStage,
          notes: childNotes.trim() || undefined,
        };
        setLocalState((prev) => ({
          ...prev,
          children: [...prev.children, newChild],
          activeChildId: childId,
        }));
      }
      setChildName('');
      setChildNotes('');
      setShowChildModal(false);
    } catch (err: unknown) {
      if (isCloudActive && firebaseUser) {
        handleFirestoreError(err, OperationType.CREATE, `users/${firebaseUser.uid}/children`);
      }
      setChildFormError(err instanceof Error ? err.message : 'Gagal menambah profil anak.');
    } finally {
      setSavingChild(false);
    }
  };

  const handleSelectChild = async (childId: string) => {
    if (isCloudActive && firebaseUser) {
      setActiveChildId(childId);
      try {
        await updateDoc(doc(db, 'users', firebaseUser.uid), {
          activeChildId: childId,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `users/${firebaseUser.uid}`);
      }
    } else {
      setLocalState((prev) => ({ ...prev, activeChildId: childId }));
    }
  };

  const ensureActiveChildPrompt = () => {
    if (!activeChild) {
      setShowChildModal(true);
      return false;
    }
    return true;
  };

  const handleToggleChecklist = useCallback(
    async (
      category: 'stimulasi' | 'deteksi' | 'islami',
      ageGroup: string,
      itemKey: string,
      status: ChecklistStatus | null
    ) => {
      if (!activeChild) {
        setShowChildModal(true);
        return;
      }

      if (isCloudActive && firebaseUser) {
        const docId = sanitizeDocId(`${category}_${itemKey}`);
        const ref = doc(
          db,
          'users',
          firebaseUser.uid,
          'children',
          activeChild.id,
          'checklistProgress',
          docId
        );
        try {
          if (status === null) {
            await deleteDoc(ref);
          } else {
            await setDoc(ref, {
              ownerId: firebaseUser.uid,
              childId: activeChild.id,
              category,
              ageGroup: ageGroup.slice(0, 30),
              itemKey: itemKey.slice(0, 120),
              status,
              observedDate: todayStr,
              updatedAt: serverTimestamp(),
            });
          }
        } catch (err) {
          handleFirestoreError(
            err,
            OperationType.WRITE,
            `users/${firebaseUser.uid}/children/${activeChild.id}/checklistProgress/${docId}`
          );
        }
      } else {
        setLocalState((prev) => {
          const childMap = { ...(prev.checklistProgress[activeChild.id] || {}) };
          if (status === null) {
            delete childMap[itemKey];
          } else {
            childMap[itemKey] = status;
          }
          return {
            ...prev,
            checklistProgress: { ...prev.checklistProgress, [activeChild.id]: childMap },
          };
        });
      }
    },
    [activeChild, isCloudActive, firebaseUser, todayStr]
  );

  const handleToggleDailyItem = useCallback(
    async (type: 'play' | 'meal', itemId: string) => {
      if (!activeChild) {
        setShowChildModal(true);
        return;
      }

      const nextPlayIds =
        type === 'play'
          ? completedPlayIds.includes(itemId)
            ? completedPlayIds.filter((id) => id !== itemId)
            : [...completedPlayIds, itemId]
          : completedPlayIds;

      const nextMealIds =
        type === 'meal'
          ? completedMealIds.includes(itemId)
            ? completedMealIds.filter((id) => id !== itemId)
            : [...completedMealIds, itemId]
          : completedMealIds;

      if (isCloudActive && firebaseUser) {
        const ref = doc(
          db,
          'users',
          firebaseUser.uid,
          'children',
          activeChild.id,
          'dailyLogs',
          todayLogId
        );
        try {
          await setDoc(ref, {
            ownerId: firebaseUser.uid,
            childId: activeChild.id,
            date: todayStr,
            completedPlayIds: nextPlayIds.slice(0, 30),
            completedMealIds: nextMealIds.slice(0, 30),
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(
            err,
            OperationType.WRITE,
            `users/${firebaseUser.uid}/children/${activeChild.id}/dailyLogs/${todayLogId}`
          );
        }
      } else {
        const key = `${activeChild.id}_${todayStr}`;
        setLocalState((prev) => ({
          ...prev,
          dailyLogs: {
            ...prev.dailyLogs,
            [key]: {
              id: todayLogId,
              ownerId: 'local_parent',
              childId: activeChild.id,
              date: todayStr,
              completedPlayIds: nextPlayIds,
              completedMealIds: nextMealIds,
            },
          },
        }));
      }
    },
    [activeChild, completedPlayIds, completedMealIds, isCloudActive, firebaseUser, todayLogId, todayStr]
  );

  const handleAddGrowthRecord = async (input: {
    date: string;
    ageMonths: number;
    weightKg: number;
    heightCm: number;
    headCm?: number;
    note?: string;
  }) => {
    if (!ensureActiveChildPrompt() || !activeChild) return;

    const recordId = `gr_${Date.now()}`;
    if (isCloudActive && firebaseUser) {
      const ref = doc(
        db,
        'users',
        firebaseUser.uid,
        'children',
        activeChild.id,
        'growthRecords',
        recordId
      );
      const payload: Record<string, unknown> = {
        ownerId: firebaseUser.uid,
        childId: activeChild.id,
        date: input.date,
        ageMonths: input.ageMonths,
        weightKg: input.weightKg,
        heightCm: input.heightCm,
        createdAt: serverTimestamp(),
      };
      if (input.headCm !== undefined) payload.headCm = input.headCm;
      if (input.note) payload.note = input.note.slice(0, 300);

      try {
        await setDoc(ref, payload);
      } catch (err) {
        handleFirestoreError(
          err,
          OperationType.CREATE,
          `users/${firebaseUser.uid}/children/${activeChild.id}/growthRecords/${recordId}`
        );
      }
    } else {
      const newRec: GrowthRecord = {
        id: recordId,
        ownerId: 'local_parent',
        childId: activeChild.id,
        ...input,
      };
      setLocalState((prev) => ({
        ...prev,
        growthRecords: {
          ...prev.growthRecords,
          [activeChild.id]: [...(prev.growthRecords[activeChild.id] || []), newRec],
        },
      }));
    }
  };

  const handleDeleteGrowthRecord = async (recordId: string) => {
    if (!activeChild) return;
    if (isCloudActive && firebaseUser) {
      const ref = doc(
        db,
        'users',
        firebaseUser.uid,
        'children',
        activeChild.id,
        'growthRecords',
        recordId
      );
      try {
        await deleteDoc(ref);
      } catch (err) {
        handleFirestoreError(
          err,
          OperationType.DELETE,
          `users/${firebaseUser.uid}/children/${activeChild.id}/growthRecords/${recordId}`
        );
      }
    } else {
      setLocalState((prev) => ({
        ...prev,
        growthRecords: {
          ...prev.growthRecords,
          [activeChild.id]: (prev.growthRecords[activeChild.id] || []).filter(
            (r) => r.id !== recordId
          ),
        },
      }));
    }
  };

  const handleSaveGameScore = useCallback(
    async (gameKey: string, score: number, stars: number) => {
      const existing = gameScores[gameKey];
      const nextHigh = Math.max(existing?.highScore || 0, score);
      const nextStars = Math.max(existing?.stars || 0, stars);
      const nextPlays = (existing?.playsCount || 0) + 1;

      if (isCloudActive && firebaseUser) {
        const gameId = sanitizeDocId(gameKey);
        const ref = doc(db, 'users', firebaseUser.uid, 'gameScores', gameId);
        try {
          await setDoc(ref, {
            ownerId: firebaseUser.uid,
            gameKey: gameKey.slice(0, 50),
            highScore: nextHigh,
            stars: nextStars,
            playsCount: nextPlays,
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(
            err,
            OperationType.WRITE,
            `users/${firebaseUser.uid}/gameScores/${gameId}`
          );
        }
      } else {
        setLocalState((prev) => ({
          ...prev,
          gameScores: {
            ...prev.gameScores,
            [gameKey]: {
              id: gameKey,
              ownerId: 'local_parent',
              gameKey,
              highScore: nextHigh,
              stars: nextStars,
              playsCount: nextPlays,
            },
          },
        }));
      }
    },
    [gameScores, isCloudActive, firebaseUser]
  );

  const handleSavePoster = async (title: string, theme: string, svgContent: string) => {
    const posterId = `poster_${Date.now()}`;
    if (isCloudActive && firebaseUser) {
      const ref = doc(db, 'users', firebaseUser.uid, 'savedPosters', posterId);
      try {
        await setDoc(ref, {
          ownerId: firebaseUser.uid,
          title: title.slice(0, 120),
          theme: theme.slice(0, 60),
          svgContent: svgContent.slice(0, 199000),
          createdAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(
          err,
          OperationType.CREATE,
          `users/${firebaseUser.uid}/savedPosters/${posterId}`
        );
      }
    } else {
      const newPoster: SavedPoster = {
        id: posterId,
        ownerId: 'local_parent',
        title,
        theme,
        svgContent,
      };
      setLocalState((prev) => ({
        ...prev,
        savedPosters: [newPoster, ...prev.savedPosters],
      }));
    }
  };

  const handleDeletePoster = async (posterId: string) => {
    if (isCloudActive && firebaseUser) {
      const ref = doc(db, 'users', firebaseUser.uid, 'savedPosters', posterId);
      try {
        await deleteDoc(ref);
      } catch (err) {
        handleFirestoreError(
          err,
          OperationType.DELETE,
          `users/${firebaseUser.uid}/savedPosters/${posterId}`
        );
      }
    } else {
      setLocalState((prev) => ({
        ...prev,
        savedPosters: prev.savedPosters.filter((p) => p.id !== posterId),
      }));
    }
  };

  const handleCreateProduct = async (
    input: Omit<DigitalProduct, 'id' | 'createdBy' | 'createdAt' | 'updatedAt'>
  ) => {
    const productId = `prod_${Date.now()}`;
    if (isCloudAdmin && firebaseUser) {
      const ref = doc(db, 'digitalProducts', productId);
      const payload: Record<string, unknown> = {
        title: input.title,
        description: input.description,
        category: input.category,
        ageRange: input.ageRange,
        priceLabel: input.priceLabel,
        priceNumeric: input.priceNumeric,
        resourceUrl: input.resourceUrl,
        coverTone: input.coverTone,
        isPublished: input.isPublished,
        createdBy: firebaseUser.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (input.developer) payload.developer = input.developer;
      if (input.accessType) payload.accessType = input.accessType;
      if (input.accessLabel) payload.accessLabel = input.accessLabel;
      if (input.version) payload.version = input.version;
      if (input.iconValue) payload.iconValue = input.iconValue;
      if (input.cardColor) payload.cardColor = input.cardColor;
      if (input.badge) payload.badge = input.badge;
      if (input.highlights && input.highlights.length > 0) payload.highlights = input.highlights;

      try {
        await setDoc(ref, payload);
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `digitalProducts/${productId}`);
      }
    } else {
      const localProd: DigitalProduct = {
        id: productId,
        ...input,
        createdBy: 'local_admin',
      };
      setLocalState((prev) => ({
        ...prev,
        customProducts: [localProd, ...prev.customProducts],
      }));
    }
  };

  const handleUpdateProduct = async (
    productId: string,
    input: Omit<DigitalProduct, 'id' | 'createdBy' | 'createdAt' | 'updatedAt'>
  ) => {
    const isLocalCustom = localState.customProducts.some((p) => p.id === productId);
    if (isCloudAdmin && firebaseUser && !isLocalCustom) {
      const ref = doc(db, 'digitalProducts', productId);
      const existing = cloudProducts.find((p) => p.id === productId);
      const payload: Record<string, unknown> = {
        title: input.title,
        description: input.description,
        category: input.category,
        ageRange: input.ageRange,
        priceLabel: input.priceLabel,
        priceNumeric: input.priceNumeric,
        resourceUrl: input.resourceUrl,
        coverTone: input.coverTone,
        isPublished: input.isPublished,
        createdBy: existing?.createdBy || firebaseUser.uid,
        createdAt: existing?.createdAt || serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (input.developer) payload.developer = input.developer;
      if (input.accessType) payload.accessType = input.accessType;
      if (input.accessLabel) payload.accessLabel = input.accessLabel;
      if (input.version) payload.version = input.version;
      if (input.iconValue) payload.iconValue = input.iconValue;
      if (input.cardColor) payload.cardColor = input.cardColor;
      if (input.badge) payload.badge = input.badge;
      if (input.highlights && input.highlights.length > 0) payload.highlights = input.highlights;

      try {
        await setDoc(ref, payload);
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `digitalProducts/${productId}`);
      }
    } else {
      setLocalState((prev) => ({
        ...prev,
        customProducts: prev.customProducts.map((p) =>
          p.id === productId ? { ...p, ...input } : p
        ),
      }));
    }
  };

  const handleDeleteProduct = async (productId: string) => {
    const isLocalCustom = localState.customProducts.some((p) => p.id === productId);
    if (isCloudAdmin && firebaseUser && !isLocalCustom) {
      try {
        await deleteDoc(doc(db, 'digitalProducts', productId));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `digitalProducts/${productId}`);
      }
    } else {
      setLocalState((prev) => ({
        ...prev,
        customProducts: prev.customProducts.filter((p) => p.id !== productId),
      }));
    }
  };

  if (!enteredApp) {
    return (
      <WelcomePanel
        firebaseUser={firebaseUser}
        authLoading={!authReady}
        onGoogleSignIn={handleGoogleSignIn}
        onEnterApp={handleEnterApp}
      />
    );
  }

  const isAdminUser = accessMode === 'AZZA123' || isCloudAdmin;

  const navItems: { id: MainTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'beranda', label: 'Katalog Fitur', icon: Home },
    { id: 'stimulasi', label: 'Stimulasi', icon: Sparkles },
    { id: 'checklist', label: 'SDIDTK & Ceklis', icon: CheckSquare },
    { id: 'islami', label: 'Islami', icon: BookOpen },
    { id: 'dunia', label: 'Kurikulum Dunia', icon: Globe },
    { id: 'dunia_belajar', label: 'Dunia Belajar', icon: GraduationCap },
    { id: 'jadwal', label: 'Jadwal 1 Thn', icon: CalendarDays },
    { id: 'kartu', label: '1.000 Kartu', icon: Images },
    { id: 'pertumbuhan', label: 'Grafik WHO', icon: LineChart },
    { id: 'nutrisi', label: 'Nutrisi & Gizi', icon: Utensils },
    { id: 'dialog', label: 'Dialog Tantrum', icon: MessageCircleHeart },
    { id: 'game', label: 'Taman Game', icon: Gamepad2 },
    { id: 'studio', label: 'Studio Poster', icon: Layers },
    { id: 'produk', label: 'Produk Digital', icon: Package },
    ...(isAdminUser ? [{ id: 'admin' as MainTab, label: 'Dashboard Admin', icon: ShieldCheck }] : []),
  ];

  const pageTitleMap: Record<MainTab, string> = {
    beranda: 'Katalog MomDadPintar',
    stimulasi: 'Panduan Stimulasi',
    checklist: 'Ceklis Tumbuh Kembang SDIDTK / KIA',
    islami: 'Kurikulum Hebat Islami',
    dunia: 'Kurikulum Dunia',
    dunia_belajar: 'Dunia Belajar (4 Fase)',
    jadwal: 'Jadwal Main 1 Tahun',
    kartu: '1.000 Activity Cards (ID–EN)',
    pertumbuhan: 'Grafik Berat & Tinggi WHO',
    nutrisi: 'Menu Makanan Bergizi',
    dialog: 'Dialog Tantrum & Marah',
    game: 'Taman Game Edukasi',
    studio: 'Studio Poster Berlapis',
    produk: 'Produk Digital',
    admin: 'Dashboard Admin',
  };

  const hourNow = new Date().getHours();
  const timeGreeting =
    hourNow < 11
      ? 'Selamat Pagi'
      : hourNow < 15
        ? 'Selamat Siang'
        : hourNow < 18
          ? 'Selamat Sore'
          : 'Selamat Malam';

  const catalogModules: {
    tab: MainTab;
    category: 'tumbuh' | 'kurikulum' | 'main' | 'keluarga';
    title: string;
    badge: string;
    rightNote: string;
    meta: string;
    desc: string;
    metricPrimary: string;
    metricSecondary: string;
    icon: React.ComponentType<{ className?: string }>;
    cardBg: string;
    iconBg: string;
    badgeTone: string;
  }[] = [
    {
      tab: 'stimulasi',
      category: 'tumbuh',
      title: 'Panduan Stimulasi',
      badge: 'Usia 0–5 Th',
      rightNote: 'Panduan Harian',
      meta: 'Motorik · Bahasa · Kognitif',
      desc: 'Parameter tumbuh kembang, kewaspadaan red flags & tips stimulasi mudah di rumah.',
      metricPrimary: `${dashboardStats.playDoneCount} main`,
      metricSecondary: 'dicatat hari ini',
      icon: Sparkles,
      cardBg: 'from-[#BAE6FD] via-[#D6EEFF] to-[#E6F4FF]',
      iconBg: 'from-[#0284C7] to-[#38BDF8]',
      badgeTone: 'bg-white/65 text-[#0C4A6E]',
    },
    {
      tab: 'checklist',
      category: 'tumbuh',
      title: 'Ceklis SDIDTK & 0–6 Th',
      badge: 'SDIDTK / KIA · 6 Aspek',
      rightNote: 'Deteksi Dini',
      meta: '66 Penanda KIA · 10 Tahap',
      desc: 'Ceklis resmi SDIDTK/KIA (29 hari–6 tahun) & 6 aspek milestone tumbuh kembang.',
      metricPrimary: `${dashboardStats.milestonePct}% selesai`,
      metricSecondary: `${dashboardStats.milestoneDone}/${dashboardStats.milestoneTotal} butir`,
      icon: CheckSquare,
      cardBg: 'from-[#FBCFE8] via-[#FCE7F3] to-[#FFE7F3]',
      iconBg: 'from-[#DB2777] to-[#F472B6]',
      badgeTone: 'bg-white/65 text-[#9D174D]',
    },
    {
      tab: 'islami',
      category: 'kurikulum',
      title: 'Kurikulum Islami',
      badge: 'Anak Hebat',
      rightNote: 'Karakter & Iman',
      meta: 'Doa · Dalil · Juz Amma',
      desc: 'Hafalan doa harian, dalil pilihan, surat pendek, pengetahuan agama & umum.',
      metricPrimary: `${dashboardStats.islamiMastered}/${dashboardStats.islamiTotal}`,
      metricSecondary: 'hafalan lancar',
      icon: BookOpen,
      cardBg: 'from-[#C7D2FE] via-[#DDE5FF] to-[#EDF1FF]',
      iconBg: 'from-[#4F46E5] to-[#818CF8]',
      badgeTone: 'bg-white/65 text-[#3730A3]',
    },
    {
      tab: 'dunia',
      category: 'kurikulum',
      title: 'Kurikulum Dunia',
      badge: '6 Metode Dunia',
      rightNote: '120 Aktivitas',
      meta: 'Montessori · Cambridge · Finlandia',
      desc: 'Panduan lengkap, mitos vs fakta, lab praktik mini & 20 ide rumah per metode.',
      metricPrimary: '120 aktivitas',
      metricSecondary: '6 metode terbaik',
      icon: Globe,
      cardBg: 'from-[#F5D0FE] via-[#FAE8FF] to-[#FCE7F3]',
      iconBg: 'from-[#C026D3] to-[#E879F9]',
      badgeTone: 'bg-white/65 text-[#86198F]',
    },
    {
      tab: 'dunia_belajar',
      category: 'main',
      title: 'Dunia Belajar',
      badge: '4 Fase · 305 Level',
      rightNote: '5 Level / Item',
      meta: 'Kuis · Dengar & Tiru · Gambar · Worksheet',
      desc: 'Zona belajar interaktif usia 0–12 tahun berisi kuis, audio tiru, papan gambar, menulis, sains & worksheet siap cetak.',
      metricPrimary: '61 item',
      metricSecondary: 'masing-masing 5 level',
      icon: GraduationCap,
      cardBg: 'from-[#DDD6FE] via-[#E0F2FE] to-[#FCE7F3]',
      iconBg: 'from-[#7C3AED] to-[#EC4899]',
      badgeTone: 'bg-white/65 text-[#5B21B6]',
    },
    {
      tab: 'jadwal',
      category: 'kurikulum',
      title: 'Jadwal Main 1 Tahun',
      badge: 'Usia 1–10 Th',
      rightNote: 'Anti-Jenuh',
      meta: 'Harian · 52 Minggu · Peta Tahun',
      desc: 'Ritme pagi–malam & 364 hari ide bermain bertema bersama MomDad sepanjang tahun.',
      metricPrimary: '52 minggu',
      metricSecondary: '6 kelompok usia',
      icon: CalendarDays,
      cardBg: 'from-[#A5F3FC] via-[#CFFAFE] to-[#E0F7FF]',
      iconBg: 'from-[#0891B2] to-[#22D3EE]',
      badgeTone: 'bg-white/65 text-[#155E75]',
    },
    {
      tab: 'kartu',
      category: 'main',
      title: '1.000 Activity Cards',
      badge: 'Dwi Bahasa ID–EN',
      rightNote: '11 Kategori',
      meta: 'Rumah · Profesi · Kendaraan · Hewan',
      desc: '1.000 kartu pintar bergambar dengan suara Indonesia & Inggris, mode flip & kuis tebak kata.',
      metricPrimary: '1.000 kartu',
      metricSecondary: 'audio, flip & kuis',
      icon: Images,
      cardBg: 'from-[#FCE7F3] via-[#E0F2FE] to-[#EDE9FE]',
      iconBg: 'from-[#DB2777] to-[#0284C7]',
      badgeTone: 'bg-white/65 text-[#0C4A6E]',
    },
    {
      tab: 'pertumbuhan',
      category: 'tumbuh',
      title: 'Grafik Berat & Tinggi',
      badge: 'Standar WHO',
      rightNote: 'Auto Evaluasi',
      meta: 'Kurva Interaktif · Status Gizi',
      desc: 'Catat riwayat berat, tinggi, dan lingkar kepala si kecil dengan grafik standar WHO.',
      metricPrimary: dashboardStats.latestGrowth
        ? `${dashboardStats.latestGrowth.weightKg} kg · ${dashboardStats.latestGrowth.heightCm} cm`
        : 'Belum ada data',
      metricSecondary: dashboardStats.growthEval ? dashboardStats.growthEval.weightLabel : 'mulai catat',
      icon: LineChart,
      cardBg: 'from-[#BFDBFE] via-[#DBEAFE] to-[#EFF6FF]',
      iconBg: 'from-[#2563EB] to-[#60A5FA]',
      badgeTone: 'bg-white/65 text-[#1E40AF]',
    },
    {
      tab: 'nutrisi',
      category: 'keluarga',
      title: 'Nutrisi & Gizi',
      badge: 'Menu Harian',
      rightNote: 'MPASI & Anak',
      meta: 'Tekstur · Ceklis · Resep Sehat',
      desc: 'Panduan porsi bergizi seimbang, resep ramah anak & ceklis makan harian.',
      metricPrimary: `${dashboardStats.mealDone}/${dashboardStats.mealTotal}`,
      metricSecondary: 'target gizi hari ini',
      icon: Utensils,
      cardBg: 'from-[#FECDD3] via-[#FFE4E6] to-[#FFF1F2]',
      iconBg: 'from-[#E11D48] to-[#FB7185]',
      badgeTone: 'bg-white/65 text-[#9F1239]',
    },
    {
      tab: 'dialog',
      category: 'keluarga',
      title: 'Dialog Tantrum & Marah',
      badge: '41 Kalimat Siap Ucap',
      rightNote: '8 Situasi Nyata',
      meta: 'Validasi · Batasan · Tenang',
      desc: 'Kata-kata dialog lembut & tegas untuk menemani anak saat tantrum, marah, dan menolak.',
      metricPrimary: '41 dialog',
      metricSecondary: 'simpan favorit & salin',
      icon: MessageCircleHeart,
      cardBg: 'from-[#FCE7F3] via-[#FFF1F7] to-[#E0F2FE]',
      iconBg: 'from-[#DB2777] to-[#0284C7]',
      badgeTone: 'bg-white/65 text-[#9D174D]',
    },
    {
      tab: 'game',
      category: 'main',
      title: 'Taman Game Edukasi',
      badge: '19 Game Seru',
      rightNote: '275 Level',
      meta: 'Otak Kiri & Kanan · Audio',
      desc: 'Hitung Ceria, Wudhu & Sholat, Coding, Inggris, Arab, Gunting, Puzzle & Musik.',
      metricPrimary: '19 game',
      metricSecondary: 'simpan bintang otomatis',
      icon: Gamepad2,
      cardBg: 'from-[#DDD6FE] via-[#EDE9FE] to-[#F5F3FF]',
      iconBg: 'from-[#7C3AED] to-[#A78BFA]',
      badgeTone: 'bg-white/65 text-[#5B21B6]',
    },
    {
      tab: 'studio',
      category: 'main',
      title: 'Studio Poster',
      badge: 'Kreasi Rumah',
      rightNote: 'Siap Cetak',
      meta: 'Editor Lapisan · Kartu Belajar',
      desc: 'Rancang dan simpan poster doa, jadwal harian, atau sertifikat apresiasi anak.',
      metricPrimary: `${savedPosters.length} karya`,
      metricSecondary: 'tersimpan rapi',
      icon: Layers,
      cardBg: 'from-[#BAE6FD] via-[#E0F2FE] to-[#FCE7F3]',
      iconBg: 'from-[#0284C7] to-[#EC4899]',
      badgeTone: 'bg-white/65 text-[#0C4A6E]',
    },
    {
      tab: 'produk',
      category: 'keluarga',
      title: 'Produk Digital',
      badge: 'E-Book & Planner',
      rightNote: 'Resmi MomDad',
      meta: 'Worksheet · Flashcard · Audio',
      desc: 'Koleksi materi siap cetak & referensi edukatif untuk mendampingi belajar di rumah.',
      metricPrimary: `${allProducts.length} produk`,
      metricSecondary: 'siap dijelajahi',
      icon: Package,
      cardBg: 'from-[#FBCFE8] via-[#E0F2FE] to-[#DBEAFE]',
      iconBg: 'from-[#EC4899] to-[#0EA5E9]',
      badgeTone: 'bg-white/65 text-[#1E3A8A]',
    },
  ];

  const filteredCatalog = catalogModules.filter((m) => {
    if (catalogCategory !== 'semua' && m.category !== catalogCategory) return false;
    const q = catalogSearch.trim().toLowerCase();
    if (!q) return true;
    return `${m.title} ${m.badge} ${m.meta} ${m.desc}`.toLowerCase().includes(q);
  });

  const handleNavClick = (id: MainTab) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderSidebarContent = () => (
    <div className="flex flex-col h-full p-5 gap-5 text-white">
      {/* Top Centered Avatar & Greeting */}
      <div className="text-center space-y-2.5 pt-1">
        <button
          type="button"
          onClick={() => handleNavClick('beranda')}
          className="mx-auto w-20 h-20 rounded-full overflow-hidden ring-4 ring-white/20 shadow-[0_12px_24px_-8px_rgba(244,114,182,0.55)] block cursor-pointer hover:scale-105 transition-transform bg-[#E0F2FE]"
        >
          <img
            src="/src/assets/images/hero_family_photo_1797874177129.jpg"
            alt="MomDadPintar"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </button>
        <div>
          <p className="font-display text-base font-bold text-white leading-tight truncate">
            Halo, {activeChild ? activeChild.name : 'MomDad'}!
          </p>
          <p className="text-[11px] font-medium text-[#BAE6FD]/85 mt-0.5">
            {catalogModules.length} modul tersedia
          </p>
        </div>
      </div>

      {/* Vertical Tactile Nav Links */}
      <nav className="flex-1 space-y-1.5 overflow-y-auto no-scrollbar pr-0.5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className={`w-full px-3.5 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-3 transition-all cursor-pointer text-left ${
                active
                  ? 'tactile-active-nav text-[#142442]'
                  : 'text-[#DCEBFA]/85 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-[#DB2777]' : 'text-[#7DD3FC]'}`} />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Bottom Pinned Family / Admin Card */}
      <div className="rounded-3xl bg-white/8 border border-white/12 p-4 text-center space-y-2.5">
        <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#F9A8D4] to-[#7DD3FC] text-[#142442] mx-auto flex items-center justify-center shadow-sm">
          {isAdminUser ? <ShieldCheck className="w-5 h-5" /> : <Baby className="w-5 h-5" />}
        </div>
        <div>
          <p className="text-xs font-bold text-white">
            {isAdminUser ? 'Panel Pengelola' : 'Profil Buah Hati'}
          </p>
          <p className="text-[11px] text-[#DCEBFA]/75 mt-0.5 leading-snug">
            {isAdminUser
              ? 'Kelola koleksi produk digital keluarga.'
              : activeChild
                ? `Aktif: ${activeChild.name}`
                : 'Tambahkan profil anak untuk pantauan penuh.'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setMobileMenuOpen(false);
            if (isAdminUser) handleNavClick('admin');
            else setShowChildModal(true);
          }}
          className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-[#EC4899] to-[#0EA5E9] hover:brightness-105 text-white text-xs font-bold cursor-pointer shadow-sm transition-all"
        >
          {isAdminUser ? 'Buka Admin' : activeChild ? 'Tambah Anak' : 'Buat Profil'}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen text-[#142442] flex flex-col lg:flex-row p-3 sm:p-4 lg:p-5 gap-4 lg:gap-5 max-w-[1520px] mx-auto">
      {/* Desktop Floating Dark Navy Sidebar */}
      <aside className="hidden lg:block w-[252px] shrink-0">
        <div className="sidebar-shell rounded-[30px] sticky top-5 h-[calc(100vh-2.5rem)] overflow-hidden">
          {renderSidebarContent()}
        </div>
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <button
            type="button"
            aria-label="Tutup menu"
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-[#142442]/50 backdrop-blur-xs cursor-pointer"
          />
          <aside className="relative z-10 w-[270px] max-w-[85vw] sidebar-shell m-3 rounded-[30px] overflow-hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Tutup menu navigasi"
              className="absolute top-3.5 right-3.5 p-2 rounded-xl bg-white/10 text-white hover:bg-white/20 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            {renderSidebarContent()}
          </aside>
        </div>
      )}

      {/* Right Main Workspace */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Workspace Header Row */}
        <header className="flex flex-wrap items-center justify-between gap-3 mb-5 px-1">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Buka menu navigasi"
              className="lg:hidden p-2.5 rounded-2xl bg-[#1C2F57] text-white shadow-sm cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#142442] leading-tight truncate">
                {pageTitleMap[activeTab]}
              </h1>
              <p className="text-[11px] font-semibold text-[#64748B] sm:hidden">
                MomDadPintar · {activeChild ? activeChild.name : 'Anak Hebat'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <div className="relative hidden sm:block w-56 md:w-64">
              <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={catalogSearch}
                onChange={(e) => {
                  setCatalogSearch(e.target.value);
                  if (activeTab !== 'beranda') setActiveTab('beranda');
                }}
                placeholder="Cari modul, game, jadwal..."
                className="w-full pl-9 pr-8 py-2.5 rounded-full bg-white/80 border border-white text-xs font-semibold text-[#142442] placeholder:text-[#64748B]/75 shadow-[0_6px_16px_-10px_rgba(27,45,82,0.22)] focus:outline-none focus:ring-2 focus:ring-[#F472B6] focus:bg-white transition-all"
              />
              {catalogSearch && (
                <button
                  type="button"
                  onClick={() => setCatalogSearch('')}
                  aria-label="Hapus pencarian"
                  className="p-1 text-[#64748B] hover:text-[#142442] absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowChildModal(true)}
              className="pl-2 pr-3.5 py-2 rounded-full bg-white/85 hover:bg-white border border-white text-[#142442] text-xs font-bold inline-flex items-center gap-2 shadow-[0_6px_16px_-10px_rgba(27,45,82,0.22)] cursor-pointer whitespace-nowrap"
            >
              <span className="w-6 h-6 rounded-full bg-gradient-to-br from-[#EC4899] to-[#0EA5E9] text-white flex items-center justify-center">
                <Baby className="w-3.5 h-3.5" />
              </span>
              <span>{activeChild ? activeChild.name : 'Profil Anak'}</span>
            </button>

            <button
              type="button"
              onClick={async () => {
                if (adminToken) {
                  try {
                    await fetch('/api/admin/logout', {
                      method: 'POST',
                      headers: { Authorization: `Bearer ${adminToken}` },
                    });
                  } catch {
                    // Ignore network error during logout
                  }
                }
                updateAdminToken('');
                if (firebaseUser) await signOutUser();
                setEnteredApp(false);
              }}
              className="px-4 py-2.5 rounded-full bg-gradient-to-r from-[#0EA5E9] to-[#EC4899] hover:brightness-105 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-[0_8px_18px_-8px_rgba(14,165,233,0.48)] cursor-pointer whitespace-nowrap"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Keluar</span>
            </button>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 space-y-5">
          {/* Optional Cloud Sync Banner if not signed in */}
          {!firebaseUser && (
            <div className="bg-gradient-to-r from-[#FCE7F3]/90 via-white/90 to-[#E0F2FE]/90 border border-white rounded-2xl px-5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
              <p className="text-xs text-[#1B2D52] leading-relaxed">
                <strong>Mode Penyimpanan Lokal:</strong> Hubungkan akun Google agar data anak tersinkronisasi aman di cloud.
              </p>
              <button
                type="button"
                onClick={handleGoogleSignIn}
                className="px-4 py-2 rounded-xl bg-white border border-[#F9A8D4] text-[#DB2777] text-xs font-bold hover:bg-[#FCE7F3] transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-2xs"
              >
                Hubungkan Google
              </button>
            </div>
          )}

          {/* Active Child Switcher Bar when multiple children or prompting first child */}
          {effectiveChildren.length === 0 ? (
            <div className="bg-white/85 border border-white rounded-3xl p-5 sm:p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold text-[#DB2777] uppercase tracking-wide mb-1">
                  Langkah Awal Pendampingan
                </p>
                <h2 className="text-lg font-bold text-[#142442]">
                  Buat Profil Buah Hati Terlebih Dahulu
                </h2>
                <p className="text-xs sm:text-sm text-[#475569] mt-0.5">
                  Stimulasi, ceklis milestone, kurva WHO, dan jadwal harian akan disesuaikan untuk si kecil.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowChildModal(true)}
                className="px-5 py-3 rounded-2xl bg-gradient-to-r from-[#EC4899] to-[#0EA5E9] hover:brightness-105 text-white font-bold text-xs inline-flex items-center gap-2 shrink-0 cursor-pointer shadow-sm"
              >
                <Plus className="w-4 h-4" />
                <span>Tambah Profil Anak</span>
              </button>
            </div>
          ) : (
            effectiveChildren.length > 1 && (
              <div className="flex items-center gap-2 flex-wrap bg-white/80 border border-white rounded-2xl px-4 py-2.5 shadow-2xs">
                <span className="text-xs font-bold text-[#475569] mr-1">Anak Aktif:</span>
                {effectiveChildren.map((child) => (
                  <button
                    key={child.id}
                    type="button"
                    onClick={() => handleSelectChild(child.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                      activeChild?.id === child.id
                        ? 'bg-[#1C2F57] text-white shadow-xs'
                        : 'bg-[#F0F7FF] text-[#475569] hover:bg-[#FCE7F3] hover:text-[#9D174D]'
                    }`}
                  >
                    {child.name} ({child.gender === 'L' ? 'L' : 'P'})
                  </button>
                ))}
              </div>
            )
          )}

          {/* Tab 1: Beranda Katalog (Reference Dashboard Style) */}
          {activeTab === 'beranda' && (
            <div className="space-y-5">
              {/* Bold Dark Navy Hero Greeting Banner */}
              <div className="hero-navy-banner rounded-[28px] p-6 sm:p-7 text-white flex flex-col md:flex-row md:items-center justify-between gap-5 border border-white/15">
                <div className="flex items-center gap-4 sm:gap-5 min-w-0">
                  <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-2xl overflow-hidden ring-2 ring-[#F9A8D4]/70 shrink-0 shadow-lg bg-[#E0F2FE]">
                    <img
                      src="/src/assets/images/hero_family_photo_1797874177129.jpg"
                      alt="Keluarga MomDadPintar"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 space-y-1.5">
                    <h2 className="text-xl sm:text-2xl font-bold leading-snug text-white">
                      {timeGreeting}, {activeChild ? `Bunda & ${activeChild.name}!` : 'Ayah & Bunda!'}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#DCEBFA] leading-relaxed max-w-2xl">
                      Semua modul stimulasi 0–5 tahun, kurikulum dunia, jadwal 1 tahun usia 1–10 tahun, 1.000 kartu pintar ID–EN, grafik WHO, gizi, dan 19 game edukasi siap dimainkan langsung dari rumah.
                    </p>
                    <p className="text-[11px] font-semibold text-[#F9A8D4]">
                      {catalogModules.length} modul aktif · 1.000 kartu ID–EN · 120 aktivitas dunia · 52 minggu jadwal · 19 game
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleNavClick('jadwal')}
                    className="px-5 py-3 rounded-2xl bg-gradient-to-r from-[#F9A8D4] to-[#7DD3FC] hover:brightness-105 text-[#142442] text-xs font-bold inline-flex items-center gap-2 cursor-pointer shadow-md whitespace-nowrap"
                  >
                    <CalendarDays className="w-4 h-4" />
                    <span>Buka Jadwal Hari Ini</span>
                  </button>
                </div>
              </div>

              {/* Filter Chips Row */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  {[
                    { id: 'semua' as const, label: 'Semua' },
                    { id: 'tumbuh' as const, label: 'Tumbuh Kembang' },
                    { id: 'kurikulum' as const, label: 'Kurikulum' },
                    { id: 'main' as const, label: 'Main & Kreasi' },
                    { id: 'keluarga' as const, label: 'Gizi & Produk' },
                  ].map((chip) => {
                    const active = catalogCategory === chip.id;
                    return (
                      <button
                        key={chip.id}
                        type="button"
                        onClick={() => setCatalogCategory(chip.id)}
                        className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-[#1C2F57] text-white shadow-sm'
                            : 'bg-white/75 text-[#334155] border border-white hover:bg-white'
                        }`}
                      >
                        {chip.label}
                      </button>
                    );
                  })}
                </div>

                <p className="text-xs font-semibold text-[#475569]">
                  Menampilkan <strong className="font-mono-num text-[#142442]">{filteredCatalog.length}</strong> modul
                </p>
              </div>

              {/* Tactile Pastel Pink & Sky-Blue Module Catalog Grid */}
              {filteredCatalog.length === 0 ? (
                <div className="bg-white/85 border border-white rounded-[26px] p-8 text-center space-y-2 shadow-xs">
                  <p className="text-sm font-bold text-[#142442]">Modul tidak ditemukan</p>
                  <p className="text-xs text-[#64748B]">
                    Coba kata kunci lain seperti stimulasi, dunia, jadwal, game, atau nutrisi.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                  {filteredCatalog.map((card) => {
                    const Icon = card.icon;
                    return (
                      <button
                        key={card.tab}
                        type="button"
                        onClick={() => handleNavClick(card.tab)}
                        className={`bg-gradient-to-br ${card.cardBg} border border-white/85 rounded-[26px] p-5 text-left shadow-[0_14px_28px_-16px_rgba(27,45,82,0.24)] hover:-translate-y-1 hover:shadow-[0_18px_34px_-16px_rgba(27,45,82,0.3)] flex flex-col justify-between gap-4 transition-all cursor-pointer group`}
                      >
                        <div className="space-y-3.5">
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`px-3 py-1 rounded-full text-[11px] font-bold ${card.badgeTone}`}
                            >
                              {card.badge}
                            </span>
                            <span className="text-[11px] font-semibold text-[#1B2D52]/75">
                              {card.rightNote}
                            </span>
                          </div>

                          <div className="flex items-center gap-3.5">
                            <div
                              className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${card.iconBg} text-white flex items-center justify-center shrink-0 shadow-[0_10px_20px_-8px_rgba(27,45,82,0.4)] group-hover:scale-105 transition-transform`}
                            >
                              <Icon className="w-7 h-7" />
                            </div>
                            <div className="min-w-0">
                              <h3 className="text-base sm:text-lg font-bold text-[#142442] leading-snug truncate">
                                {card.title}
                              </h3>
                              <p className="text-[11px] font-semibold text-[#334155]/85 mt-0.5 truncate">
                                {card.meta}
                              </p>
                            </div>
                          </div>

                          <p className="text-xs sm:text-[13px] text-[#334155] leading-relaxed">
                            {card.desc}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-white/60 flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="w-7 h-7 rounded-xl bg-white/65 text-[#142442] flex items-center justify-center shrink-0">
                              <UserCheck className="w-3.5 h-3.5" />
                            </span>
                            <div className="min-w-0 leading-tight">
                              <p className="text-xs font-bold font-mono-num text-[#142442] truncate">
                                {card.metricPrimary}
                              </p>
                              <p className="text-[10px] font-semibold text-[#475569] truncate">
                                {card.metricSecondary}
                              </p>
                            </div>
                          </div>
                          <span className="text-xs font-bold text-[#142442] inline-flex items-center gap-1 shrink-0 group-hover:translate-x-0.5 transition-transform">
                            Detail <ChevronRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              {isAdminUser && (
                <div className="bg-gradient-to-r from-[#FCE7F3] via-white to-[#E0F2FE] border border-white rounded-[24px] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#1C2F57] text-white flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#142442]">Akses Pengelola Produk Digital</p>
                      <p className="text-xs text-[#475569]">
                        Tambah atau perbarui koleksi e-book &amp; worksheet langsung dari Dashboard Admin.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleNavClick('admin')}
                    className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#EC4899] to-[#0EA5E9] hover:brightness-105 text-white text-xs font-bold shrink-0 cursor-pointer shadow-xs"
                  >
                    Buka Dashboard Admin
                  </button>
                </div>
              )}
            </div>
          )}

        {activeTab === 'stimulasi' && (
          <StimulationSection
            checklistMap={checklistMap}
            completedPlayIds={completedPlayIds}
            onToggleObservation={(cat, grp, key, st) => handleToggleChecklist(cat, grp, key, st)}
            onTogglePlaySlot={(slotId) => handleToggleDailyItem('play', slotId)}
          />
        )}

        {activeTab === 'checklist' && (
          <ChecklistSection
            checklistMap={checklistMap}
            onToggleChecklist={(cat, grp, key, st) => handleToggleChecklist(cat, grp, key, st)}
            activeChildId={activeChild?.id}
            activeChildName={activeChild?.name}
          />
        )}

        {activeTab === 'islami' && (
          <IslamicCurriculumSection
            checklistMap={checklistMap}
            onUpdateProgress={(cat, grp, key, st) => handleToggleChecklist(cat, grp, key, st)}
          />
        )}

        {activeTab === 'dunia' && <WorldCurriculumSection />}

        {activeTab === 'dunia_belajar' && <DuniaBelajarSection />}

        {activeTab === 'jadwal' && <YearlyScheduleSection />}

        {activeTab === 'kartu' && <ActivityCardsSection />}

        {activeTab === 'pertumbuhan' && (
          <GrowthChartSection
            activeChild={activeChild}
            records={growthRecords}
            onAddRecord={handleAddGrowthRecord}
            onDeleteRecord={handleDeleteGrowthRecord}
          />
        )}

        {activeTab === 'nutrisi' && (
          <NutritionSection
            completedMealIds={completedMealIds}
            onToggleMeal={(mealId) => handleToggleDailyItem('meal', mealId)}
          />
        )}

        {activeTab === 'dialog' && <TantrumDialogSection />}

        {activeTab === 'game' && (
          <KidsGamesSection gameScores={gameScores} onSaveGameScore={handleSaveGameScore} />
        )}

        {activeTab === 'studio' && (
          <LayeredStudioSection
            savedPosters={savedPosters}
            onSavePoster={handleSavePoster}
            onDeletePoster={handleDeletePoster}
          />
        )}

        {activeTab === 'produk' && (
          <ProductsAndAdminSection
            mode="catalog"
            accessMode={accessMode}
            isCloudAdmin={isCloudAdmin}
            products={allProducts}
            onCreateProduct={handleCreateProduct}
            onUpdateProduct={handleUpdateProduct}
            onDeleteProduct={handleDeleteProduct}
            onNavigateToStudio={() => setActiveTab('studio')}
          />
        )}

        {activeTab === 'admin' && (
          <ProductsAndAdminSection
            mode="admin"
            accessMode={accessMode}
            isCloudAdmin={isCloudAdmin}
            adminToken={adminToken}
            onAdminTokenChange={updateAdminToken}
            products={allProducts}
            onCreateProduct={handleCreateProduct}
            onUpdateProduct={handleUpdateProduct}
            onDeleteProduct={handleDeleteProduct}
            onNavigateToStudio={() => setActiveTab('studio')}
          />
        )}
      </main>

      {/* Clean Footer */}
      <footer className="mt-8 rounded-2xl border border-white/75 bg-white/65 backdrop-blur-sm px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#475569]">
        <div className="flex items-center gap-2">
          <span className="font-display font-bold text-[#1B2D52]">MomDadPintar</span>
          <span aria-hidden="true">·</span>
          <span>Pendamping Tumbuh Kembang &amp; Kurikulum Anak Hebat 0–10 Tahun</span>
        </div>
        <span>Ramah Orang Tua &amp; Buah Hati</span>
      </footer>
      </div>

      {/* Add Child Modal */}
      {showChildModal && (
        <div className="fixed inset-0 z-50 bg-[#142442]/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-white rounded-[28px] max-w-md w-full overflow-hidden shadow-2xl">
            <div className="h-2.5 w-full bg-gradient-to-r from-[#EC4899] via-[#A78BFA] to-[#0EA5E9]" />
            <div className="p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5 text-[#0284C7]">
                <div className="w-9 h-9 rounded-xl bg-[#E0F2FE] flex items-center justify-center">
                  <Baby className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-[#14283C]">Tambah Profil Anak</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowChildModal(false)}
                className="p-2 rounded-xl bg-[#F0F7FF] hover:bg-[#E0F2FE] text-[#475569] cursor-pointer transition-colors"
                aria-label="Tutup modal profil anak"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddChild} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#475569] mb-1">
                  Nama Panggilan Si Kecil
                </label>
                <input
                  type="text"
                  maxLength={80}
                  value={childName}
                  onChange={(e) => setChildName(e.target.value)}
                  placeholder="Contoh: Aisyah / Rayyan"
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm text-[#14283C] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#475569] mb-1">
                    Tanggal Lahir
                  </label>
                  <input
                    type="date"
                    value={childBirthDate}
                    onChange={(e) => setChildBirthDate(e.target.value)}
                    required
                    className="w-full px-3 py-2.5 rounded-xl border border-[#CBD5E1] text-xs font-mono-num text-[#14283C] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#475569] mb-1">
                    Jenis Kelamin
                  </label>
                  <select
                    value={childGender}
                    onChange={(e) => setChildGender(e.target.value as 'L' | 'P')}
                    className="w-full px-3 py-2.5 rounded-xl border border-[#CBD5E1] text-sm bg-white text-[#14283C] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
                  >
                    <option value="L">Laki-Laki (L)</option>
                    <option value="P">Perempuan (P)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#475569] mb-1">
                  Tahap Usia Saat Ini
                </label>
                <select
                  value={childAgeStage}
                  onChange={(e) => setChildAgeStage(e.target.value as AgeStageId)}
                  className="w-full px-3 py-2.5 rounded-xl border border-[#CBD5E1] text-sm bg-white text-[#14283C] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
                >
                  {AGE_STAGE_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#475569] mb-1">
                  Catatan Khusus (Opsional)
                </label>
                <input
                  type="text"
                  maxLength={300}
                  value={childNotes}
                  onChange={(e) => setChildNotes(e.target.value)}
                  placeholder="Contoh: Suka buah alpukat & sedang belajar doa"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm text-[#14283C] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
                />
              </div>

              {childFormError && (
                <p className="text-xs text-[#DC2626] bg-[#FEF2F2] border border-[#FECACA] rounded-xl px-3 py-2">
                  {childFormError}
                </p>
              )}

              <button
                type="submit"
                disabled={savingChild}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#0284C7] to-[#0EA5E9] hover:from-[#0369A1] hover:to-[#0284C7] text-white font-bold text-sm cursor-pointer disabled:opacity-60 shadow-sm transition-all"
              >
                {savingChild ? 'Menyimpan...' : 'Simpan Profil Anak'}
              </button>
            </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
