import { FormEvent, useCallback, useEffect, useMemo, useState } from 'react';
import { User } from 'firebase/auth';
import {
  ArrowRight,
  BookOpen,
  Check,
  Copy,
  LogOut,
  Plus,
  Trash2,
  Users,
} from 'lucide-react';
import { findBookAndStage, MUTUN_BOOKS } from '../data/mutun';
import {
  ClassroomAnnouncementDoc,
  ClassroomDoc,
  ClassroomMemberDoc,
  createClassroom,
  joinClassroomByCode,
  leaveClassroom,
  loadClassroomDetail,
  postClassroomAnnouncement,
  removeClassroomAnnouncement,
  UserEnrollmentDoc,
} from '../services/classroomService';
import { PracticeMode, StudentProgress } from '../types';

interface ClassroomViewProps {
  authReady: boolean;
  user: User | null;
  progress: StudentProgress;
  enrollments: UserEnrollmentDoc[];
  syncStatus: 'idle' | 'syncing' | 'synced' | 'error';
  onSignIn: () => Promise<void>;
  onSignOut: () => Promise<void>;
  onEnrollmentsChange: (next: UserEnrollmentDoc[]) => void;
  onOpenStage: (stageId: string, mode?: PracticeMode) => void;
  onShowToast: (msg: string) => void;
}

function readableError(err: unknown): string {
  if (!(err instanceof Error)) return 'Something went wrong. Please try again.';
  try {
    const parsed = JSON.parse(err.message) as { error?: string };
    if (parsed.error) {
      if (parsed.error.toLowerCase().includes('permission')) {
        return 'You do not have permission for this action.';
      }
      return parsed.error;
    }
  } catch {
    // Plain message already
  }
  return err.message;
}

function formatShortDate(ms: number): string {
  return new Date(ms).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
  });
}

export function ClassroomView({
  authReady,
  user,
  progress,
  enrollments,
  syncStatus,
  onSignIn,
  onSignOut,
  onEnrollmentsChange,
  onOpenStage,
  onShowToast,
}: ClassroomViewProps) {
  const [signingIn, setSigningIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [createTitle, setCreateTitle] = useState('');
  const [createDescription, setCreateDescription] = useState('');
  const [createBookId, setCreateBookId] = useState<string>(MUTUN_BOOKS[0].id);
  const [creating, setCreating] = useState(false);

  const [joinCodeInput, setJoinCodeInput] = useState('');
  const [joining, setJoining] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  const [selectedClassroomId, setSelectedClassroomId] = useState<string | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState<string | null>(null);
  const [classroomDetail, setClassroomDetail] = useState<{
    classroom: ClassroomDoc;
    members: ClassroomMemberDoc[];
    announcements: ClassroomAnnouncementDoc[];
  } | null>(null);

  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [confirmLeave, setConfirmLeave] = useState(false);
  const [leaving, setLeaving] = useState(false);

  const [showAnnForm, setShowAnnForm] = useState(false);
  const [annTitle, setAnnTitle] = useState('');
  const [annBody, setAnnBody] = useState('');
  const [annStageId, setAnnStageId] = useState('');
  const [postingAnn, setPostingAnn] = useState(false);
  const [confirmDeleteAnnId, setConfirmDeleteAnnId] = useState<string | null>(null);

  useEffect(() => {
    if (enrollments.length === 0) {
      setSelectedClassroomId(null);
      setClassroomDetail(null);
      return;
    }
    const stillExists = enrollments.some((e) => e.classroomId === selectedClassroomId);
    if (!selectedClassroomId || !stillExists) {
      setSelectedClassroomId(enrollments[0].classroomId);
    }
  }, [enrollments, selectedClassroomId]);

  const refreshClassroomDetail = useCallback(async (classroomId: string) => {
    setDetailLoading(true);
    setDetailError(null);
    setConfirmLeave(false);
    setConfirmDeleteAnnId(null);
    try {
      const detail = await loadClassroomDetail(classroomId);
      setClassroomDetail(detail);
    } catch (err) {
      setDetailError(readableError(err));
      setClassroomDetail(null);
    } finally {
      setDetailLoading(false);
    }
  }, []);

  useEffect(() => {
    if (user && selectedClassroomId) {
      void refreshClassroomDetail(selectedClassroomId);
    } else {
      setClassroomDetail(null);
    }
  }, [user, selectedClassroomId, refreshClassroomDetail]);

  const bookById = useMemo(() => {
    return new Map(MUTUN_BOOKS.map((b) => [b.id as string, b]));
  }, []);

  const selectedBook = classroomDetail
    ? bookById.get(classroomDetail.classroom.bookId) ?? MUTUN_BOOKS[0]
    : null;

  const isTeacherOfSelected = Boolean(
    user && classroomDetail && classroomDetail.classroom.teacherId === user.uid
  );

  const handleSignInClick = async () => {
    setSigningIn(true);
    setAuthError(null);
    try {
      await onSignIn();
    } catch (err) {
      setAuthError(readableError(err));
    } finally {
      setSigningIn(false);
    }
  };

  const handleCreateCircle = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (!createTitle.trim()) {
      setActionError('Please enter a name for your study circle.');
      return;
    }
    setCreating(true);
    setActionError(null);
    try {
      const created = await createClassroom(
        user,
        {
          title: createTitle,
          description: createDescription,
          bookId: createBookId,
        },
        progress
      );
      onEnrollmentsChange([created, ...enrollments]);
      setSelectedClassroomId(created.classroomId);
      setCreateTitle('');
      setCreateDescription('');
      setShowCreateForm(false);
      onShowToast(`Study circle created · Code ${created.joinCode}`);
    } catch (err) {
      setActionError(readableError(err));
    } finally {
      setCreating(false);
    }
  };

  const handleJoinCircle = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setJoining(true);
    setActionError(null);
    try {
      const joined = await joinClassroomByCode(user, joinCodeInput, progress);
      const exists = enrollments.some((enr) => enr.classroomId === joined.classroomId);
      if (!exists) {
        onEnrollmentsChange([joined, ...enrollments]);
      }
      setSelectedClassroomId(joined.classroomId);
      setJoinCodeInput('');
      onShowToast(exists ? 'Already enrolled in this circle' : `Joined ${joined.title}`);
    } catch (err) {
      setActionError(readableError(err));
    } finally {
      setJoining(false);
    }
  };

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      onShowToast(`Join code ${code} copied`);
      window.setTimeout(() => setCopiedCode((prev) => (prev === code ? null : prev)), 2000);
    } catch {
      onShowToast(`Join code: ${code}`);
    }
  };

  const handleLeaveCircle = async () => {
    if (!user || !classroomDetail) return;
    setLeaving(true);
    setDetailError(null);
    try {
      const targetId = classroomDetail.classroom.id;
      await leaveClassroom(user.uid, targetId);
      const remaining = enrollments.filter((e) => e.classroomId !== targetId);
      onEnrollmentsChange(remaining);
      setConfirmLeave(false);
      onShowToast('Left study circle');
    } catch (err) {
      setDetailError(readableError(err));
    } finally {
      setLeaving(false);
    }
  };

  const handlePostAnnouncement = async (e: FormEvent) => {
    e.preventDefault();
    if (!user || !classroomDetail) return;
    if (!annTitle.trim() || !annBody.trim()) {
      setDetailError('Please include both a title and a message.');
      return;
    }
    setPostingAnn(true);
    setDetailError(null);
    try {
      await postClassroomAnnouncement(user, classroomDetail.classroom.id, {
        title: annTitle,
        body: annBody,
        stageId: annStageId,
      });
      setAnnTitle('');
      setAnnBody('');
      setAnnStageId('');
      setShowAnnForm(false);
      await refreshClassroomDetail(classroomDetail.classroom.id);
      onShowToast('Announcement posted');
    } catch (err) {
      setDetailError(readableError(err));
    } finally {
      setPostingAnn(false);
    }
  };

  const handleDeleteAnnouncement = async (announcementId: string) => {
    if (!classroomDetail) return;
    setDetailError(null);
    try {
      await removeClassroomAnnouncement(classroomDetail.classroom.id, announcementId);
      setConfirmDeleteAnnId(null);
      await refreshClassroomDetail(classroomDetail.classroom.id);
      onShowToast('Announcement removed');
    } catch (err) {
      setDetailError(readableError(err));
    }
  };

  if (!authReady) {
    return (
      <div className="mx-auto max-w-5xl px-6 py-16 text-center">
        <p className="text-sm text-[#526058] dark:text-[#98A8A0]">
          Loading your classroom…
        </p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-12 md:py-20">
        <div className="border-b border-[#E0E5DD] pb-6 dark:border-[#23302B]">
          <p className="text-xs font-medium text-[#526058] dark:text-[#98A8A0]">
            Study circles &amp; cloud sync
          </p>
          <h1 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#18221D] sm:text-4xl dark:text-[#EDF2EE]">
            Classroom &amp; Halaqat
          </h1>
        </div>

        <div className="mt-8 rounded-lg border border-[#E0E5DD] bg-white p-8 sm:p-10 dark:border-[#23302B] dark:bg-[#141E1A]">
          <span
            dir="rtl"
            className="font-arabic text-2xl text-[#14533C] dark:text-[#66BA95]"
          >
            حَلَقَاتُ الْعِلْمِ
          </span>
          <h2 className="font-display mt-3 text-2xl font-semibold text-[#18221D] dark:text-[#EDF2EE]">
            Study together, keep every note saved
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#526058] dark:text-[#98A8A0]">
            Sign in with Google to synchronize your memorization across all 13 classical
            texts, back up personal study notes and streaks, and join or lead private
            study circles using an invite code.
          </p>

          <dl className="mt-8 grid grid-cols-1 gap-6 border-t border-[#EBEEE9] pt-6 sm:grid-cols-3 dark:border-[#23302B]">
            <div>
              <dt className="text-sm font-semibold text-[#18221D] dark:text-[#EDF2EE]">
                Cross-device sync
              </dt>
              <dd className="mt-1 text-xs leading-relaxed text-[#526058] dark:text-[#98A8A0]">
                Pick up on your phone or laptop with XP, streaks, and notes intact.
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-[#18221D] dark:text-[#EDF2EE]">
                Private circles
              </dt>
              <dd className="mt-1 text-xs leading-relaxed text-[#526058] dark:text-[#98A8A0]">
                Teachers share a 6-character code so only invited students join.
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-[#18221D] dark:text-[#EDF2EE]">
                Assigned passages
              </dt>
              <dd className="mt-1 text-xs leading-relaxed text-[#526058] dark:text-[#98A8A0]">
                Post weekly reading lessons linked straight to the matn stage.
              </dd>
            </div>
          </dl>

          {authError && (
            <p
              role="alert"
              className="mt-6 rounded-md border border-[#F2C6C2] bg-[#FEF3F2] px-4 py-2.5 text-xs text-[#B42318] dark:border-[#5D2926] dark:bg-[#2A1413] dark:text-[#F9A8A1]"
            >
              {authError}
            </p>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={handleSignInClick}
              disabled={signingIn}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-md bg-[#14533C] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0F402E] disabled:opacity-60 dark:bg-[#2B7A5B] dark:hover:bg-[#348E6A]"
            >
              <span>{signingIn ? 'Opening sign-in…' : 'Sign in with Google'}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <p className="text-xs text-[#526058] dark:text-[#98A8A0]">
              Your existing local progress will be kept and backed up on first sign-in.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-10 md:py-14">
      {/* Account header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E0E5DD] pb-6 dark:border-[#23302B]">
        <div>
          <p className="text-xs font-medium text-[#526058] dark:text-[#98A8A0]">
            {user.displayName || 'Student'} <span aria-hidden="true">·</span>{' '}
            {user.email} <span aria-hidden="true">·</span>{' '}
            {syncStatus === 'syncing'
              ? 'Saving…'
              : syncStatus === 'error'
                ? 'Sync paused'
                : 'Saved to account'}
          </p>
          <h1 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#18221D] sm:text-4xl dark:text-[#EDF2EE]">
            Classroom &amp; Halaqat
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setShowCreateForm((v) => !v);
              setActionError(null);
            }}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-md bg-[#14533C] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#0F402E] dark:bg-[#2B7A5B] dark:hover:bg-[#348E6A]"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{showCreateForm ? 'Close form' : 'Create circle'}</span>
          </button>

          <button
            type="button"
            onClick={() => void onSignOut()}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-md border border-[#CBD3CA] px-3.5 py-2 text-xs font-medium text-[#526058] transition-colors hover:bg-[#EFF2EC] hover:text-[#18221D] dark:border-[#2E3E37] dark:text-[#A4B3AC] dark:hover:bg-[#1B2722] dark:hover:text-[#EDF2EE]"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Sign out</span>
          </button>
        </div>
      </div>

      {/* Create / Join controls */}
      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-12">
        <form
          onSubmit={handleJoinCircle}
          className="flex flex-wrap items-end gap-3 rounded-lg border border-[#E0E5DD] bg-white p-5 lg:col-span-5 dark:border-[#23302B] dark:bg-[#141E1A]"
        >
          <div className="min-w-[160px] flex-1">
            <label
              htmlFor="join-code-input"
              className="block text-xs font-medium text-[#18221D] dark:text-[#EDF2EE]"
            >
              Join a study circle
            </label>
            <input
              id="join-code-input"
              type="text"
              maxLength={8}
              value={joinCodeInput}
              onChange={(e) => setJoinCodeInput(e.target.value.toUpperCase())}
              placeholder="Enter 6-letter code"
              className="mt-1.5 min-h-[40px] w-full rounded-md border border-[#CBD3CA] bg-[#F8F9F6] px-3 text-sm tracking-wider text-[#18221D] uppercase placeholder:normal-case placeholder:tracking-normal focus:border-[#14533C] focus:outline-none dark:border-[#2E3E37] dark:bg-[#0E1512] dark:text-[#EDF2EE] dark:focus:border-[#4EA882]"
            />
          </div>
          <button
            type="submit"
            disabled={joining || joinCodeInput.trim().length < 6}
            className="min-h-[40px] cursor-pointer rounded-md border border-[#14533C] px-4 py-2 text-xs font-medium text-[#14533C] transition-colors hover:bg-[#14533C] hover:text-white disabled:cursor-not-allowed disabled:opacity-50 dark:border-[#4EA882] dark:text-[#7CD0AB] dark:hover:bg-[#2B7A5B] dark:hover:text-white"
          >
            {joining ? 'Joining…' : 'Join'}
          </button>
        </form>

        <div className="rounded-lg border border-[#E0E5DD] bg-white p-5 lg:col-span-7 dark:border-[#23302B] dark:bg-[#141E1A]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-medium text-[#18221D] dark:text-[#EDF2EE]">
              Your study snapshot shared with classmates
            </p>
            <p className="text-xs text-[#526058] dark:text-[#98A8A0]">
              Email stays private
            </p>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-4 border-t border-[#EBEEE9] pt-3 dark:border-[#23302B]">
            <div>
              <p className="text-xs text-[#526058] dark:text-[#98A8A0]">Total XP</p>
              <p className="font-display mt-0.5 text-xl font-semibold text-[#18221D] tabular-nums dark:text-[#EDF2EE]">
                {progress.totalXp}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#526058] dark:text-[#98A8A0]">Streak</p>
              <p className="font-display mt-0.5 text-xl font-semibold text-[#18221D] tabular-nums dark:text-[#EDF2EE]">
                {progress.streakDays} {progress.streakDays === 1 ? 'day' : 'days'}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#526058] dark:text-[#98A8A0]">Mastered</p>
              <p className="font-display mt-0.5 text-xl font-semibold text-[#18221D] tabular-nums dark:text-[#EDF2EE]">
                {
                  Object.values(progress.stageProgress).filter(
                    (s) => s.masteryLevel >= 3
                  ).length
                }
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Inline Create Circle Form */}
      {showCreateForm && (
        <form
          onSubmit={handleCreateCircle}
          className="mt-6 space-y-4 rounded-lg border border-[#CBD3CA] bg-white p-6 dark:border-[#2E3E37] dark:bg-[#141E1A]"
        >
          <h2 className="font-display text-xl font-semibold text-[#18221D] dark:text-[#EDF2EE]">
            Start a new study circle
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label
                htmlFor="circle-title"
                className="block text-xs font-medium text-[#18221D] dark:text-[#EDF2EE]"
              >
                Circle name
              </label>
              <input
                id="circle-title"
                type="text"
                maxLength={80}
                value={createTitle}
                onChange={(e) => setCreateTitle(e.target.value)}
                placeholder="e.g., Fajr Circle — Usul al-Thalatha"
                className="mt-1.5 min-h-[40px] w-full rounded-md border border-[#CBD3CA] bg-[#F8F9F6] px-3 text-sm text-[#18221D] focus:border-[#14533C] focus:outline-none dark:border-[#2E3E37] dark:bg-[#0E1512] dark:text-[#EDF2EE]"
              />
            </div>

            <div>
              <label
                htmlFor="circle-book"
                className="block text-xs font-medium text-[#18221D] dark:text-[#EDF2EE]"
              >
                Primary text
              </label>
              <select
                id="circle-book"
                value={createBookId}
                onChange={(e) => setCreateBookId(e.target.value)}
                className="mt-1.5 min-h-[40px] w-full rounded-md border border-[#CBD3CA] bg-[#F8F9F6] px-3 text-sm text-[#18221D] focus:border-[#14533C] focus:outline-none dark:border-[#2E3E37] dark:bg-[#0E1512] dark:text-[#EDF2EE]"
              >
                {MUTUN_BOOKS.map((b) => (
                  <option key={b.id} value={b.id}>
                    Level {b.mustawa} · {b.title} ({b.discipline})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="circle-desc"
              className="block text-xs font-medium text-[#18221D] dark:text-[#EDF2EE]"
            >
              Description (optional)
            </label>
            <textarea
              id="circle-desc"
              rows={2}
              maxLength={240}
              value={createDescription}
              onChange={(e) => setCreateDescription(e.target.value)}
              placeholder="Meeting cadence, weekly target, or teacher notes."
              className="mt-1.5 w-full rounded-md border border-[#CBD3CA] bg-[#F8F9F6] px-3 py-2 text-sm text-[#18221D] focus:border-[#14533C] focus:outline-none dark:border-[#2E3E37] dark:bg-[#0E1512] dark:text-[#EDF2EE]"
            />
          </div>

          <div className="flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setShowCreateForm(false)}
              className="min-h-[40px] cursor-pointer rounded-md border border-[#CBD3CA] px-4 py-2 text-xs font-medium text-[#526058] hover:bg-[#EFF2EC] dark:border-[#2E3E37] dark:text-[#A4B3AC]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={creating}
              className="min-h-[40px] cursor-pointer rounded-md bg-[#14533C] px-4 py-2 text-xs font-medium text-white hover:bg-[#0F402E] disabled:opacity-60 dark:bg-[#2B7A5B]"
            >
              {creating ? 'Creating…' : 'Create study circle'}
            </button>
          </div>
        </form>
      )}

      {actionError && (
        <p
          role="alert"
          className="mt-4 rounded-md border border-[#F2C6C2] bg-[#FEF3F2] px-4 py-2.5 text-xs text-[#B42318] dark:border-[#5D2926] dark:bg-[#2A1413] dark:text-[#F9A8A1]"
        >
          {actionError}
        </p>
      )}

      {/* Enrolled Circles & Detail Workspace */}
      {enrollments.length === 0 ? (
        <div className="mt-8 rounded-lg border border-dashed border-[#CBD3CA] bg-white p-10 text-center dark:border-[#2E3E37] dark:bg-[#141E1A]">
          <Users
            className="mx-auto h-7 w-7 text-[#7B8A82] dark:text-[#6D7D75]"
            aria-hidden="true"
          />
          <h2 className="font-display mt-3 text-xl font-semibold text-[#18221D] dark:text-[#EDF2EE]">
            No study circles yet
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#526058] dark:text-[#98A8A0]">
            Enter a 6-character invite code from your teacher above, or start your own
            study circle to assign weekly passages.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left rail: Enrolled circles */}
          <aside className="space-y-2.5 lg:col-span-4">
            <p className="px-1 text-xs font-medium text-[#526058] dark:text-[#98A8A0]">
              Your circles ({enrollments.length})
            </p>
            <div className="space-y-2">
              {enrollments.map((enr) => {
                const isSelected = enr.classroomId === selectedClassroomId;
                const book = bookById.get(enr.bookId);
                return (
                  <button
                    key={enr.classroomId}
                    type="button"
                    onClick={() => setSelectedClassroomId(enr.classroomId)}
                    className={`flex min-h-[76px] w-full cursor-pointer flex-col justify-between rounded-lg border p-4 text-left transition-colors ${
                      isSelected
                        ? 'border-[#14533C] bg-white dark:border-[#4EA882] dark:bg-[#192620]'
                        : 'border-[#E0E5DD] bg-white/70 hover:bg-white dark:border-[#23302B] dark:bg-[#141E1A]/70 dark:hover:bg-[#141E1A]'
                    }`}
                  >
                    <p className="text-sm font-semibold text-[#18221D] dark:text-[#EDF2EE]">
                      {enr.title}
                    </p>
                    <p className="mt-1.5 text-xs text-[#526058] tabular-nums dark:text-[#98A8A0]">
                      {enr.role === 'teacher' ? 'Teacher' : 'Student'}{' '}
                      <span aria-hidden="true">·</span> {book?.title ?? 'Classical text'}{' '}
                      <span aria-hidden="true">·</span> {enr.joinCode}
                    </p>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Right detail panel */}
          <div className="space-y-6 lg:col-span-8">
            {detailLoading && (
              <div className="rounded-lg border border-[#E0E5DD] bg-white p-8 text-sm text-[#526058] dark:border-[#23302B] dark:bg-[#141E1A] dark:text-[#98A8A0]">
                Loading circle details…
              </div>
            )}

            {detailError && !detailLoading && (
              <p
                role="alert"
                className="rounded-md border border-[#F2C6C2] bg-[#FEF3F2] px-4 py-3 text-xs text-[#B42318] dark:border-[#5D2926] dark:bg-[#2A1413] dark:text-[#F9A8A1]"
              >
                {detailError}
              </p>
            )}

            {classroomDetail && !detailLoading && (
              <>
                {/* Circle Summary Header */}
                <section className="rounded-lg border border-[#E0E5DD] bg-white p-6 dark:border-[#23302B] dark:bg-[#141E1A]">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-medium text-[#526058] tabular-nums dark:text-[#98A8A0]">
                        Led by {classroomDetail.classroom.teacherName}{' '}
                        <span aria-hidden="true">·</span>{' '}
                        {classroomDetail.members.length}{' '}
                        {classroomDetail.members.length === 1 ? 'member' : 'members'}
                        {selectedBook && (
                          <>
                            {' '}
                            <span aria-hidden="true">·</span> {selectedBook.title}
                          </>
                        )}
                      </p>
                      <h2 className="font-display mt-1 text-2xl font-semibold text-[#18221D] dark:text-[#EDF2EE]">
                        {classroomDetail.classroom.title}
                      </h2>
                      {classroomDetail.classroom.description && (
                        <p className="mt-2 max-w-xl text-sm text-[#526058] dark:text-[#98A8A0]">
                          {classroomDetail.classroom.description}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => void handleCopyCode(classroomDetail.classroom.joinCode)}
                        className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-md border border-[#CBD3CA] bg-[#F8F9F6] px-3.5 py-2 text-xs font-medium tracking-wider text-[#18221D] tabular-nums hover:bg-[#EFF2EC] dark:border-[#2E3E37] dark:bg-[#0E1512] dark:text-[#EDF2EE]"
                      >
                        {copiedCode === classroomDetail.classroom.joinCode ? (
                          <Check className="h-3.5 w-3.5 text-[#14533C] dark:text-[#66BA95]" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                        <span>{classroomDetail.classroom.joinCode}</span>
                      </button>

                      {selectedBook && (
                        <button
                          type="button"
                          onClick={() => onOpenStage(selectedBook.stages[0].id, 'study')}
                          className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-md bg-[#14533C] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#0F402E] dark:bg-[#2B7A5B]"
                        >
                          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Open book</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {!isTeacherOfSelected && (
                    <div className="mt-5 flex justify-end border-t border-[#EBEEE9] pt-4 dark:border-[#23302B]">
                      {confirmLeave ? (
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setConfirmLeave(false)}
                            className="min-h-[38px] cursor-pointer rounded-md border border-[#CBD3CA] px-3 py-1.5 text-xs font-medium text-[#526058] dark:border-[#2E3E37] dark:text-[#A4B3AC]"
                          >
                            Cancel
                          </button>
                          <button
                            type="button"
                            disabled={leaving}
                            onClick={() => void handleLeaveCircle()}
                            className="min-h-[38px] cursor-pointer rounded-md bg-[#B42318] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#912018] disabled:opacity-60"
                          >
                            {leaving ? 'Leaving…' : 'Confirm leave'}
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmLeave(true)}
                          className="cursor-pointer text-xs font-medium text-[#526058] hover:text-[#B42318] dark:text-[#98A8A0]"
                        >
                          Leave circle
                        </button>
                      )}
                    </div>
                  )}
                </section>

                {/* Announcements & Assigned Passages */}
                <section className="rounded-lg border border-[#E0E5DD] bg-white p-6 dark:border-[#23302B] dark:bg-[#141E1A]">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="font-display text-xl font-semibold text-[#18221D] dark:text-[#EDF2EE]">
                      Lessons &amp; announcements
                    </h3>
                    {isTeacherOfSelected && (
                      <button
                        type="button"
                        onClick={() => setShowAnnForm((v) => !v)}
                        className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-md border border-[#CBD3CA] px-3 py-1.5 text-xs font-medium text-[#18221D] hover:bg-[#EFF2EC] dark:border-[#2E3E37] dark:text-[#EDF2EE] dark:hover:bg-[#1E2B25]"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{showAnnForm ? 'Cancel' : 'Post lesson'}</span>
                      </button>
                    )}
                  </div>

                  {showAnnForm && isTeacherOfSelected && (
                    <form
                      onSubmit={handlePostAnnouncement}
                      className="mt-4 space-y-3 rounded-md border border-[#E0E5DD] bg-[#F8F9F6] p-4 dark:border-[#283831] dark:bg-[#0E1512]"
                    >
                      <input
                        type="text"
                        maxLength={100}
                        value={annTitle}
                        onChange={(e) => setAnnTitle(e.target.value)}
                        placeholder="Announcement title (e.g., Week 2 Memorization)"
                        className="min-h-[40px] w-full rounded-md border border-[#CBD3CA] bg-white px-3 text-sm text-[#18221D] focus:border-[#14533C] focus:outline-none dark:border-[#2E3E37] dark:bg-[#141E1A] dark:text-[#EDF2EE]"
                      />
                      <textarea
                        rows={3}
                        maxLength={600}
                        value={annBody}
                        onChange={(e) => setAnnBody(e.target.value)}
                        placeholder="Write guidance, recitation time, or review reminders…"
                        className="w-full rounded-md border border-[#CBD3CA] bg-white px-3 py-2 text-sm text-[#18221D] focus:border-[#14533C] focus:outline-none dark:border-[#2E3E37] dark:bg-[#141E1A] dark:text-[#EDF2EE]"
                      />
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <select
                          value={annStageId}
                          onChange={(e) => setAnnStageId(e.target.value)}
                          className="min-h-[40px] max-w-full flex-1 rounded-md border border-[#CBD3CA] bg-white px-3 text-xs text-[#18221D] focus:border-[#14533C] focus:outline-none dark:border-[#2E3E37] dark:bg-[#141E1A] dark:text-[#EDF2EE]"
                        >
                          <option value="">No linked passage (optional)</option>
                          {selectedBook && (
                            <optgroup label={selectedBook.title}>
                              {selectedBook.stages.map((st) => (
                                <option key={st.id} value={st.id}>
                                  {st.number}. {st.title}
                                </option>
                              ))}
                            </optgroup>
                          )}
                          {MUTUN_BOOKS.filter((b) => b.id !== selectedBook?.id).map((b) => (
                            <optgroup key={b.id} label={b.title}>
                              {b.stages.map((st) => (
                                <option key={st.id} value={st.id}>
                                  {st.number}. {st.title}
                                </option>
                              ))}
                            </optgroup>
                          ))}
                        </select>

                        <button
                          type="submit"
                          disabled={postingAnn}
                          className="min-h-[40px] cursor-pointer rounded-md bg-[#14533C] px-4 py-2 text-xs font-medium text-white hover:bg-[#0F402E] disabled:opacity-60 dark:bg-[#2B7A5B]"
                        >
                          {postingAnn ? 'Posting…' : 'Publish'}
                        </button>
                      </div>
                    </form>
                  )}

                  {classroomDetail.announcements.length === 0 ? (
                    <p className="mt-4 text-sm text-[#526058] dark:text-[#98A8A0]">
                      {isTeacherOfSelected
                        ? 'Post your first lesson or assigned passage for this circle.'
                        : 'Your teacher has not posted any announcements yet.'}
                    </p>
                  ) : (
                    <div className="mt-4 divide-y divide-[#EBEEE9] dark:divide-[#23302B]">
                      {classroomDetail.announcements.map((ann) => {
                        const linked = ann.stageId ? findBookAndStage(ann.stageId) : null;
                        return (
                          <article key={ann.id} className="py-4 first:pt-2 last:pb-0">
                            <div className="flex flex-wrap items-start justify-between gap-3">
                              <div>
                                <p className="text-xs text-[#526058] tabular-nums dark:text-[#98A8A0]">
                                  {ann.authorName} <span aria-hidden="true">·</span>{' '}
                                  {formatShortDate(ann.createdAtMs)}
                                </p>
                                <h4 className="mt-1 text-sm font-semibold text-[#18221D] dark:text-[#EDF2EE]">
                                  {ann.title}
                                </h4>
                              </div>

                              {isTeacherOfSelected && (
                                confirmDeleteAnnId === ann.id ? (
                                  <div className="flex items-center gap-2">
                                    <button
                                      type="button"
                                      onClick={() => setConfirmDeleteAnnId(null)}
                                      className="cursor-pointer text-xs text-[#526058] dark:text-[#98A8A0]"
                                    >
                                      Cancel
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => void handleDeleteAnnouncement(ann.id)}
                                      className="cursor-pointer text-xs font-medium text-[#B42318]"
                                    >
                                      Delete
                                    </button>
                                  </div>
                                ) : (
                                  <button
                                    type="button"
                                    aria-label="Delete announcement"
                                    onClick={() => setConfirmDeleteAnnId(ann.id)}
                                    className="cursor-pointer p-1 text-[#7B8A82] hover:text-[#B42318]"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                                  </button>
                                )
                              )}
                            </div>

                            <p className="mt-2 text-sm leading-relaxed whitespace-pre-line text-[#38463F] dark:text-[#C5D1CA]">
                              {ann.body}
                            </p>

                            {linked && (
                              <button
                                type="button"
                                onClick={() => onOpenStage(linked.stage.id, 'study')}
                                className="mt-3 inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 text-xs font-medium text-[#14533C] underline-offset-4 hover:underline dark:text-[#66BA95]"
                              >
                                <span>
                                  Open passage: {linked.book.title} — {linked.stage.title}
                                </span>
                                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            )}
                          </article>
                        );
                      })}
                    </div>
                  )}
                </section>

                {/* Non-PII Roster & Progress Leaderboard */}
                <section className="rounded-lg border border-[#E0E5DD] bg-white p-6 dark:border-[#23302B] dark:bg-[#141E1A]">
                  <h3 className="font-display text-xl font-semibold text-[#18221D] dark:text-[#EDF2EE]">
                    Circle progress
                  </h3>
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead>
                        <tr className="border-b border-[#E0E5DD] text-xs font-medium text-[#526058] dark:border-[#23302B] dark:text-[#98A8A0]">
                          <th className="py-2.5 pr-4 font-medium">Student</th>
                          <th className="py-2.5 pr-4 font-medium">Role</th>
                          <th className="py-2.5 pr-4 text-right font-medium">Mastered</th>
                          <th className="py-2.5 pr-4 text-right font-medium">Streak</th>
                          <th className="py-2.5 text-right font-medium">XP</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#EBEEE9] dark:divide-[#23302B]">
                        {classroomDetail.members.map((member) => {
                          const isMe = member.userId === user.uid;
                          return (
                            <tr
                              key={member.userId}
                              className={
                                isMe
                                  ? 'bg-[#F2F6F3] dark:bg-[#192620]'
                                  : ''
                              }
                            >
                              <td className="py-3 pr-4 font-medium text-[#18221D] dark:text-[#EDF2EE]">
                                {member.displayName}
                                {isMe && (
                                  <span className="ml-2 text-xs font-normal text-[#526058] dark:text-[#98A8A0]">
                                    (you)
                                  </span>
                                )}
                              </td>
                              <td className="py-3 pr-4 text-xs text-[#526058] dark:text-[#98A8A0]">
                                {member.role === 'teacher' ? 'Teacher' : 'Student'}
                              </td>
                              <td className="py-3 pr-4 text-right text-[#38463F] tabular-nums dark:text-[#C5D1CA]">
                                {member.masteredCount}
                              </td>
                              <td className="py-3 pr-4 text-right text-[#38463F] tabular-nums dark:text-[#C5D1CA]">
                                {member.streakDays}d
                              </td>
                              <td className="py-3 text-right font-semibold text-[#14533C] tabular-nums dark:text-[#66BA95]">
                                {member.totalXp}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </section>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
