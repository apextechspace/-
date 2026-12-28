import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { accountUser, requireAccountClient, supabase, type AccountUser as User } from './account';
import { SiteFooter } from './components/SiteFooter';
import { ClassroomView } from './components/ClassroomView';
import { LibraryView } from './components/LibraryView';
import { PracticeWorkspace } from './components/PracticeWorkspace';
import { ProgressView } from './components/ProgressView';
import { ReviewView } from './components/ReviewView';
import { TopBar } from './components/TopBar';
import { findBookAndStage, MUTUN_BOOKS } from './data/mutun';
import {
  listUserEnrollments,
  loadUserCloudProgress,
  saveUserCloudProgress,
  syncMemberSnapshots,
  UserEnrollmentDoc,
} from './services/classroomService';
import { ActiveRoute, MatnBook, PracticeMode, StudentProgress } from './types';
import {
  addDaysIso,
  advanceStreak,
  calculateMastery,
  createInitialProgress,
  getOrCreateStageProgress,
  isDueForReview,
  loadProgress,
  REVIEW_INTERVALS,
  saveProgress,
} from './utils/progress';

function mergeProgress(
  local: StudentProgress,
  cloud: Partial<StudentProgress>
): StudentProgress {
  const mergedStages = { ...local.stageProgress };
  for (const [stageId, remoteStage] of Object.entries(cloud.stageProgress ?? {})) {
    const existing = mergedStages[stageId];
    if (
      !existing ||
      remoteStage.masteryLevel > existing.masteryLevel ||
      remoteStage.clozeBestScore > existing.clozeBestScore ||
      remoteStage.reviewCount > existing.reviewCount
    ) {
      mergedStages[stageId] = remoteStage;
    }
  }

  const mergedNotes: Record<string, string> = { ...local.stageNotes };
  for (const [stageId, note] of Object.entries(cloud.stageNotes ?? {})) {
    if (typeof note === 'string' && note.trim().length > 0) {
      mergedNotes[stageId] = note;
    }
  }

  const mergedActivity = { ...local.activityLog };
  for (const [dateKey, remoteDay] of Object.entries(cloud.activityLog ?? {})) {
    const localDay = mergedActivity[dateKey];
    if (!localDay || remoteDay.xpEarned >= localDay.xpEarned) {
      mergedActivity[dateKey] = remoteDay;
    }
  }

  const milestones = Array.from(
    new Set([...(local.celebratedMilestones ?? []), ...(cloud.celebratedMilestones ?? [])])
  ).sort((a, b) => a - b);

  return {
    ...local,
    totalXp: Math.max(local.totalXp, cloud.totalXp ?? 0),
    streakDays: Math.max(local.streakDays, cloud.streakDays ?? 0),
    bestStreakDays: Math.max(local.bestStreakDays, cloud.bestStreakDays ?? 0),
    lastActiveDate:
      (cloud.lastActiveDate ?? '') > (local.lastActiveDate ?? '')
        ? cloud.lastActiveDate ?? null
        : local.lastActiveDate,
    dailyGoalXp: cloud.dailyGoalXp ?? local.dailyGoalXp,
    dailyGoalPassages: cloud.dailyGoalPassages ?? local.dailyGoalPassages,
    celebratedMilestones: milestones,
    stageProgress: mergedStages,
    stageNotes: mergedNotes,
    activityLog: mergedActivity,
    preferences: cloud.preferences
      ? {
          ...local.preferences,
          ...cloud.preferences,
        }
      : local.preferences,
  };
}

export default function App() {
  const [progress, setProgress] = useState<StudentProgress>(() => loadProgress());
  const [activeRoute, setActiveRoute] = useState<ActiveRoute>(()=>new URLSearchParams(window.location.search).has('account')?'classroom':'library');
  const [selectedStageId, setSelectedStageId] = useState<string>(MUTUN_BOOKS[0].stages[0].id);
  const [practiceMode, setPracticeMode] = useState<PracticeMode>('study');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [authReady, setAuthReady] = useState(false);
  const [cloudUser, setCloudUser] = useState<User | null>(null);
  const [storageScope, setStorageScope] = useState<string | null>(null);
  const [recovery, setRecovery] = useState(false);
  const scopeRef = useRef<string | null>(null);
  const importGuestRef = useRef(false);
  const [cloudHydrated, setCloudHydrated] = useState(false);
  const [enrollments, setEnrollments] = useState<UserEnrollmentDoc[]>([]);
  const [syncStatus, setSyncStatus] = useState<'idle' | 'syncing' | 'synced' | 'error'>('idle');

  const cloudDocExistsRef = useRef(false);
  const skipNextSyncRef = useRef(false);
  const lastSnapshotKeyRef = useRef('');
  const progressRef = useRef(progress);
  progressRef.current = progress;

  useEffect(() => {
    saveProgress(progress, storageScope);
  }, [progress, storageScope]);

  // Scroll once the destination's content has been committed to the DOM.
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [activeRoute, selectedStageId]);

  // Authentication is independent of guest study. Never merge another account's cache.
  useEffect(() => {
    if (!supabase) {setAuthReady(true); return;}
    const {data:{subscription}} = supabase.auth.onAuthStateChange((event,session)=>{
      const user=session?.user ? accountUser(session.user) : null;
      const uid=user?.uid ?? null;
      if (event === 'PASSWORD_RECOVERY') {setRecovery(true); setActiveRoute('classroom');}
      if (uid !== scopeRef.current) {
        saveProgress(progressRef.current, scopeRef.current);
        let next=loadProgress(uid);
        if (uid && importGuestRef.current && !scopeRef.current) next=mergeProgress(next,loadProgress());
        importGuestRef.current=false;
        scopeRef.current=uid;
        progressRef.current=next;
        setProgress(next);
        setStorageScope(uid);
        setCloudHydrated(false);
        cloudDocExistsRef.current=false;
        skipNextSyncRef.current=false;
        lastSnapshotKeyRef.current='';
        setEnrollments([]);
        setSyncStatus(uid?'syncing':'idle');
      }
      setCloudUser(prev=>prev?.uid===uid && prev?.displayName===user?.displayName && prev?.email===user?.email ? prev : user);
      setAuthReady(true);
    });
    return ()=>subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!cloudUser || recovery) return;
    let active=true;
    const user=cloudUser;
    setCloudHydrated(false);
    setSyncStatus('syncing');
    void (async()=>{
      try {
        const [cloudData, userEnrollments]=await Promise.all([loadUserCloudProgress(user.uid),listUserEnrollments(user.uid)]);
        if(!active || scopeRef.current!==user.uid)return;
        setEnrollments(userEnrollments);
        if(cloudData) {
          cloudDocExistsRef.current=true;
          setProgress(prev=>mergeProgress(prev,cloudData));
        } else {
          await saveUserCloudProgress(user,progressRef.current,false);
          if(!active || scopeRef.current!==user.uid)return;
          cloudDocExistsRef.current=true;
        }
        setSyncStatus('synced');
        setCloudHydrated(true);
      } catch {
        if(active && scopeRef.current===user.uid) setSyncStatus('error');
      }
    })();
    return ()=>{active=false;};
  }, [cloudUser, recovery]);

  // Debounced cloud progress save when authenticated
  useEffect(() => {
    if (!cloudUser || !cloudHydrated || recovery || scopeRef.current !== cloudUser.uid) return;

    if (skipNextSyncRef.current) {
      skipNextSyncRef.current = false;
      return;
    }

    const masteredCount = Object.values(progress.stageProgress).filter(
      (s) => s.masteryLevel >= 3
    ).length;
    const snapshotKey = `${progress.totalXp}:${progress.streakDays}:${masteredCount}`;

    const timer = window.setTimeout(async () => {
      if (scopeRef.current !== cloudUser.uid) return;
      setSyncStatus('syncing');
      try {
        await saveUserCloudProgress(cloudUser, progress, cloudDocExistsRef.current);
        if (scopeRef.current !== cloudUser.uid) return;
        cloudDocExistsRef.current = true;
        if (enrollments.length > 0 && snapshotKey !== lastSnapshotKeyRef.current) {
          await syncMemberSnapshots(cloudUser, enrollments, progress);
          lastSnapshotKeyRef.current = snapshotKey;
        }
        setSyncStatus('synced');
      } catch {
        if(scopeRef.current === cloudUser.uid) setSyncStatus('error');
      }
    }, 1800);

    return () => window.clearTimeout(timer);
  }, [cloudUser, cloudHydrated, progress, enrollments, recovery]);

  useEffect(() => {
    const root = document.documentElement;
    if (progress.preferences.darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [progress.preferences.darkMode]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const showToast = (msg: string) => setToastMessage(msg);

  const dueStages = useMemo(() => {
    return Object.values(progress.stageProgress).filter((sp) => isDueForReview(sp));
  }, [progress.stageProgress]);

  const currentSelection =
    findBookAndStage(selectedStageId) ?? {
      book: MUTUN_BOOKS[0],
      stage: MUTUN_BOOKS[0].stages[0],
    };

  const handleOpenStage = (stageId: string, mode: PracticeMode = 'study') => {
    setSelectedStageId(stageId);
    setPracticeMode(mode);
    setActiveRoute('practice');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleNavigate = (route: ActiveRoute) => {
    setActiveRoute(route);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handlePrimaryAction = () => {
    if (dueStages.length > 0) {
      handleNavigate('review');
    } else {
      const nextUnmastered =
        MUTUN_BOOKS.flatMap((b) => b.stages).find(
          (s) => (progress.stageProgress[s.id]?.masteryLevel ?? 0) < 3
        ) ?? MUTUN_BOOKS[0].stages[0];
      handleOpenStage(nextUnmastered.id, 'study');
    }
  };

  const handleTogglePref = (
    key: 'showTashkeel' | 'showTransliteration' | 'showTranslation' | 'darkMode'
  ) => {
    setProgress((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        [key]: !prev.preferences[key],
      },
    }));
  };

  const handleChangeFontScale = (
    scale: StudentProgress['preferences']['arabicFontScale']
  ) => {
    setProgress((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        arabicFontScale: scale,
      },
    }));
  };

  const handleSaveNote = (stageId: string, note: string) => {
    setProgress((prev) => ({
      ...prev,
      stageNotes: {
        ...prev.stageNotes,
        [stageId]: note,
      },
    }));
  };

  const handleMixedQuizComplete = (xpEarned: number, scorePct: number) => {
    setProgress((prev) => advanceStreak(prev, xpEarned));
    showToast(`Mixed drill complete (${scorePct}%) · +${xpEarned} XP`);
  };

  const scheduleNextInterval = (currentIntervalDays: number, passed: boolean) => {
    if (!passed) return REVIEW_INTERVALS[0];
    const currentIdx = REVIEW_INTERVALS.indexOf(currentIntervalDays);
    if (currentIdx === -1) return REVIEW_INTERVALS[0];
    return REVIEW_INTERVALS[Math.min(currentIdx + 1, REVIEW_INTERVALS.length - 1)];
  };

  const handleMarkStudied = (stageId: string, bookId: MatnBook['id']) => {
    setProgress((prev) => {
      const existing = getOrCreateStageProgress(prev, stageId, bookId);
      const firstTime = !existing.studyCompleted;
      const nextInterval = existing.intervalDays > 0 ? existing.intervalDays : REVIEW_INTERVALS[0];

      const updatedStage = {
        ...existing,
        studyCompleted: true,
        lastReviewedAt: new Date().toISOString(),
        intervalDays: nextInterval,
        nextReviewAt: existing.nextReviewAt ?? addDaysIso(nextInterval),
      };
      updatedStage.masteryLevel = calculateMastery(updatedStage);

      const base = firstTime ? advanceStreak(prev, 15, stageId) : prev;
      if (firstTime) {
        showToast('Marked as studied · +15 XP');
      } else {
        showToast('Already marked as studied');
      }

      return {
        ...base,
        stageProgress: {
          ...base.stageProgress,
          [stageId]: updatedStage,
        },
      };
    });
  };

  const handleClozeComplete = (
    stageId: string,
    bookId: MatnBook['id'],
    scorePct: number,
    xpEarned: number
  ) => {
    setProgress((prev) => {
      const existing = getOrCreateStageProgress(prev, stageId, bookId);
      const passed = scorePct >= 70;
      const nextInterval = scheduleNextInterval(existing.intervalDays, passed);

      const updatedStage = {
        ...existing,
        clozeCompleted: existing.clozeCompleted || passed,
        clozeBestScore: Math.max(existing.clozeBestScore, scorePct),
        lastReviewedAt: new Date().toISOString(),
        intervalDays: nextInterval,
        nextReviewAt: addDaysIso(nextInterval),
        reviewCount: existing.reviewCount + 1,
      };
      updatedStage.masteryLevel = calculateMastery(updatedStage);

      const base = advanceStreak(prev, xpEarned, stageId);
      showToast(
        passed
          ? `Recall complete (${scorePct}%) · +${xpEarned} XP`
          : `Practice recorded · +${xpEarned} XP`
      );

      return {
        ...base,
        stageProgress: {
          ...base.stageProgress,
          [stageId]: updatedStage,
        },
      };
    });
  };

  const handleSequenceComplete = (
    stageId: string,
    bookId: MatnBook['id'],
    xpEarned: number
  ) => {
    setProgress((prev) => {
      const existing = getOrCreateStageProgress(prev, stageId, bookId);
      const nextInterval = scheduleNextInterval(existing.intervalDays, true);

      const updatedStage = {
        ...existing,
        sequenceCompleted: true,
        lastReviewedAt: new Date().toISOString(),
        intervalDays: nextInterval,
        nextReviewAt: addDaysIso(nextInterval),
        reviewCount: existing.reviewCount + 1,
      };
      updatedStage.masteryLevel = calculateMastery(updatedStage);

      const base = advanceStreak(prev, xpEarned, stageId);
      showToast(`Order verified · +${xpEarned} XP`);

      return {
        ...base,
        stageProgress: {
          ...base.stageProgress,
          [stageId]: updatedStage,
        },
      };
    });
  };

  const handleUpdateDailyGoals = (dailyGoalXp: number, dailyGoalPassages: number) => {
    setProgress((prev) => ({
      ...prev,
      dailyGoalXp,
      dailyGoalPassages,
    }));
    showToast(`Daily targets updated (${dailyGoalXp} XP · ${dailyGoalPassages} passages)`);
  };

  const handleMarkMilestoneCelebrated = (days: number) => {
    setProgress((prev) => {
      if (prev.celebratedMilestones.includes(days)) return prev;
      return {
        ...prev,
        celebratedMilestones: [...prev.celebratedMilestones, days],
      };
    });
  };

  const handleResetProgress = () => {
    const fresh = createInitialProgress();
    fresh.preferences.darkMode = progress.preferences.darkMode;
    setProgress(fresh);
    showToast(cloudUser ? 'Study progress cleared' : 'Local study progress cleared');
  };

  const handleSignOut = async () => {
    const {error}=await requireAccountClient().auth.signOut();
    showToast(error?'Could not sign out. Please try again.':'Signed out');
  };

  return (
    <div className="sanctuary-app flex min-h-screen flex-col text-[#18221D] transition-colors duration-200 dark:text-[#EDF2EE]">
      <TopBar
        activeRoute={activeRoute}
        onNavigate={handleNavigate}
        primaryActionLabel={dueStages.length > 0 ? `Review (${dueStages.length})` : 'Continue'}
        onPrimaryAction={handlePrimaryAction}
        darkMode={progress.preferences.darkMode}
        onToggleTheme={() => handleTogglePref('darkMode')}
        signedIn={Boolean(cloudUser)}
      />

      <main className="sanctuary-main flex-1">
        {activeRoute === 'library' && (
          <LibraryView
            books={MUTUN_BOOKS}
            progress={progress}
            dueCount={dueStages.length}
            onStartStage={handleOpenStage}
            onOpenReview={() => handleNavigate('review')}
          />
        )}

        {activeRoute === 'practice' && (
          <PracticeWorkspace
            book={currentSelection.book}
            stage={currentSelection.stage}
            mode={practiceMode}
            progress={progress}
            onModeChange={setPracticeMode}
            onSelectStage={(stageId) => handleOpenStage(stageId, 'study')}
            onBackToLibrary={() => handleNavigate('library')}
            onTogglePref={handleTogglePref}
            onChangeFontScale={handleChangeFontScale}
            onSaveNote={handleSaveNote}
            onMarkStudied={handleMarkStudied}
            onClozeComplete={handleClozeComplete}
            onSequenceComplete={handleSequenceComplete}
          />
        )}

        {activeRoute === 'review' && (
          <ReviewView
            progress={progress}
            onStartReview={handleOpenStage}
            onExploreLibrary={() => handleNavigate('library')}
            onMixedQuizComplete={handleMixedQuizComplete}
          />
        )}

        {activeRoute === 'classroom' && (
          <ClassroomView
            authReady={authReady}
            user={cloudUser}
            progress={progress}
            enrollments={enrollments}
            syncStatus={syncStatus}
            onImportGuest={(v) => {importGuestRef.current=v}}
            onGuest={() => handleNavigate('library')}
            recovery={recovery}
            onRecoveryDone={() => {setRecovery(false); window.history.replaceState(null,'',window.location.pathname); showToast('Password updated');}}
            onSignOut={handleSignOut}
            onEnrollmentsChange={setEnrollments}
            onOpenStage={handleOpenStage}
            onShowToast={showToast}
          />
        )}

        {activeRoute === 'progress' && (
          <ProgressView
            books={MUTUN_BOOKS}
            progress={progress}
            isSignedIn={Boolean(cloudUser)}
            syncStatus={syncStatus}
            onOpenClassroom={() => handleNavigate('classroom')}
            onTogglePref={handleTogglePref}
            onUpdateDailyGoals={handleUpdateDailyGoals}
            onMarkMilestoneCelebrated={handleMarkMilestoneCelebrated}
            onResetProgress={handleResetProgress}
          />
        )}
      </main>

      <SiteFooter passage={activeRoute==='practice' ? currentSelection.book.title+' · '+currentSelection.stage.title+' ('+currentSelection.stage.id+')' : undefined} navigate={handleNavigate} darkMode={progress.preferences.darkMode} toggleTheme={()=>handleTogglePref('darkMode')} signedIn={Boolean(cloudUser)} synced={Boolean(cloudUser && syncStatus === 'synced')} />

      {/* Subtle transient feedback toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="animate-settle fixed right-6 bottom-6 z-40 rounded-md border border-[#14533C]/20 bg-[#18221D] px-4 py-2.5 text-xs font-medium text-white shadow-md dark:border-[#4EA882]/30 dark:bg-[#1E2E27] dark:text-[#EDF2EE]"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
