import { User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  increment,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { StudentProgress } from '../types';

export interface UserEnrollmentDoc {
  userId: string;
  classroomId: string;
  title: string;
  bookId: string;
  joinCode: string;
  role: 'teacher' | 'student';
  joinedAt?: unknown;
}

export interface ClassroomDoc {
  id: string;
  title: string;
  description: string;
  bookId: string;
  joinCode: string;
  teacherId: string;
  teacherName: string;
  memberCount: number;
}

export interface ClassroomMemberDoc {
  userId: string;
  classroomId: string;
  displayName: string;
  role: 'teacher' | 'student';
  totalXp: number;
  streakDays: number;
  masteredCount: number;
}

export interface ClassroomAnnouncementDoc {
  id: string;
  classroomId: string;
  authorId: string;
  authorName: string;
  title: string;
  body: string;
  stageId: string;
  createdAtMs: number;
}

function sanitizeDisplayName(user: User): string {
  const raw = (user.displayName || user.email?.split('@')[0] || 'Student').trim();
  return raw.slice(0, 80) || 'Student';
}

function clampNumber(n: number, min: number, max: number): number {
  if (!Number.isFinite(n)) return min;
  return Math.max(min, Math.min(max, Math.round(n)));
}

function generateJoinCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  const values = new Uint32Array(6);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    crypto.getRandomValues(values);
    for (let i = 0; i < 6; i++) {
      out += chars[values[i] % chars.length];
    }
  } else {
    for (let i = 0; i < 6; i++) {
      out += chars[Math.floor(Math.random() * chars.length)];
    }
  }
  return out;
}

function countMastered(progress: StudentProgress): number {
  return Object.values(progress.stageProgress).filter((s) => s.masteryLevel >= 3).length;
}

/** Keeps outgoing maps safely within blueprint volumetric boundaries */
function buildProgressPayload(user: User, progress: StudentProgress) {
  const stageEntries = Object.entries(progress.stageProgress).slice(0, 120);
  const noteEntries = Object.entries(progress.stageNotes)
    .filter(([, v]) => typeof v === 'string')
    .slice(0, 120)
    .map(([k, v]) => [k, v.slice(0, 2000)] as const);
  const activityEntries = Object.entries(progress.activityLog).slice(-180);

  return {
    userId: user.uid,
    displayName: sanitizeDisplayName(user),
    email: (user.email || '').slice(0, 160),
    totalXp: clampNumber(progress.totalXp, 0, 1000000),
    streakDays: clampNumber(progress.streakDays, 0, 10000),
    bestStreakDays: clampNumber(progress.bestStreakDays, 0, 10000),
    lastActiveDate: (progress.lastActiveDate || '').slice(0, 16),
    dailyGoalXp: clampNumber(progress.dailyGoalXp, 30, 1000),
    dailyGoalPassages: clampNumber(progress.dailyGoalPassages, 1, 20),
    celebratedMilestones: progress.celebratedMilestones
      .filter((n) => typeof n === 'number' && Number.isFinite(n))
      .slice(0, 10),
    stageProgress: Object.fromEntries(stageEntries),
    stageNotes: Object.fromEntries(noteEntries),
    activityLog: Object.fromEntries(activityEntries),
    preferences: {
      showTashkeel: Boolean(progress.preferences.showTashkeel),
      showTransliteration: Boolean(progress.preferences.showTransliteration),
      showTranslation: Boolean(progress.preferences.showTranslation),
      darkMode: Boolean(progress.preferences.darkMode),
      arabicFontScale: progress.preferences.arabicFontScale || 'md',
    },
  };
}

export async function loadUserCloudProgress(
  uid: string
): Promise<Partial<StudentProgress> | null> {
  const path = `users/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'users', uid));
    if (!snap.exists()) return null;
    const data = snap.data();
    return {
      totalXp: typeof data.totalXp === 'number' ? data.totalXp : 0,
      streakDays: typeof data.streakDays === 'number' ? data.streakDays : 0,
      bestStreakDays: typeof data.bestStreakDays === 'number' ? data.bestStreakDays : 0,
      lastActiveDate: data.lastActiveDate || null,
      dailyGoalXp: typeof data.dailyGoalXp === 'number' ? data.dailyGoalXp : 120,
      dailyGoalPassages:
        typeof data.dailyGoalPassages === 'number' ? data.dailyGoalPassages : 2,
      celebratedMilestones: Array.isArray(data.celebratedMilestones)
        ? data.celebratedMilestones
        : [],
      stageProgress: data.stageProgress ?? {},
      stageNotes: data.stageNotes ?? {},
      activityLog: data.activityLog ?? {},
      preferences: data.preferences,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function saveUserCloudProgress(
  user: User,
  progress: StudentProgress,
  existsAlready: boolean
): Promise<void> {
  const path = `users/${user.uid}`;
  const ref = doc(db, 'users', user.uid);
  const base = buildProgressPayload(user, progress);

  try {
    if (existsAlready) {
      await updateDoc(ref, {
        displayName: base.displayName,
        email: base.email,
        totalXp: base.totalXp,
        streakDays: base.streakDays,
        bestStreakDays: base.bestStreakDays,
        lastActiveDate: base.lastActiveDate,
        dailyGoalXp: base.dailyGoalXp,
        dailyGoalPassages: base.dailyGoalPassages,
        celebratedMilestones: base.celebratedMilestones,
        stageProgress: base.stageProgress,
        stageNotes: base.stageNotes,
        activityLog: base.activityLog,
        preferences: base.preferences,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        ...base,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function listUserEnrollments(
  uid: string
): Promise<UserEnrollmentDoc[]> {
  const path = `users/${uid}/enrollments`;
  try {
    const snap = await getDocs(
      query(collection(db, 'users', uid, 'enrollments'), limit(30))
    );
    return snap.docs.map((d) => d.data() as UserEnrollmentDoc);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function syncMemberSnapshots(
  user: User,
  enrollments: UserEnrollmentDoc[],
  progress: StudentProgress
): Promise<void> {
  if (enrollments.length === 0) return;
  const displayName = sanitizeDisplayName(user);
  const totalXp = clampNumber(progress.totalXp, 0, 1000000);
  const streakDays = clampNumber(progress.streakDays, 0, 10000);
  const masteredCount = clampNumber(countMastered(progress), 0, 500);

  for (const enr of enrollments.slice(0, 10)) {
    const path = `classrooms/${enr.classroomId}/members/${user.uid}`;
    try {
      await updateDoc(
        doc(db, 'classrooms', enr.classroomId, 'members', user.uid),
        {
          displayName,
          totalXp,
          streakDays,
          masteredCount,
          updatedAt: serverTimestamp(),
        }
      );
    } catch {
      // Skip silently if student was removed from a circle
      void path;
    }
  }
}

export async function createClassroom(
  user: User,
  input: { title: string; description: string; bookId: string },
  progress: StudentProgress
): Promise<UserEnrollmentDoc> {
  const title = input.title.trim().slice(0, 80);
  const description = input.description.trim().slice(0, 240);
  const teacherName = sanitizeDisplayName(user);
  const joinCode = generateJoinCode();
  const classroomRef = doc(collection(db, 'classrooms'));
  const classroomId = classroomRef.id;

  const batch = writeBatch(db);
  batch.set(classroomRef, {
    title,
    description,
    bookId: input.bookId,
    joinCode,
    teacherId: user.uid,
    teacherName,
    memberCount: 1,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  batch.set(doc(db, 'classroomCodes', joinCode), {
    joinCode,
    classroomId,
    teacherId: user.uid,
    title,
    bookId: input.bookId,
    createdAt: serverTimestamp(),
  });

  batch.set(doc(db, 'classrooms', classroomId, 'members', user.uid), {
    userId: user.uid,
    classroomId,
    displayName: teacherName,
    role: 'teacher',
    totalXp: clampNumber(progress.totalXp, 0, 1000000),
    streakDays: clampNumber(progress.streakDays, 0, 10000),
    masteredCount: clampNumber(countMastered(progress), 0, 500),
    joinedAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  batch.set(doc(db, 'users', user.uid, 'enrollments', classroomId), {
    userId: user.uid,
    classroomId,
    title,
    bookId: input.bookId,
    joinCode,
    role: 'teacher',
    joinedAt: serverTimestamp(),
  });

  try {
    await batch.commit();
    return {
      userId: user.uid,
      classroomId,
      title,
      bookId: input.bookId,
      joinCode,
      role: 'teacher',
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `classrooms/${classroomId}`);
  }
}

export async function joinClassroomByCode(
  user: User,
  rawCode: string,
  progress: StudentProgress
): Promise<UserEnrollmentDoc> {
  const joinCode = rawCode.trim().toUpperCase();
  if (!/^[A-Z0-9]{6,8}$/.test(joinCode)) {
    throw new Error('Please enter a valid 6-character join code.');
  }

  let codeSnap;
  try {
    codeSnap = await getDoc(doc(db, 'classroomCodes', joinCode));
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `classroomCodes/${joinCode}`);
  }

  if (!codeSnap.exists()) {
    throw new Error('No study circle found with that join code.');
  }

  const codeData = codeSnap.data() as {
    classroomId: string;
    title: string;
    bookId: string;
    teacherId: string;
  };
  const classroomId = codeData.classroomId;

  // Check if already enrolled
  const existingEnrollment = await getDoc(
    doc(db, 'users', user.uid, 'enrollments', classroomId)
  );
  if (existingEnrollment.exists()) {
    return existingEnrollment.data() as UserEnrollmentDoc;
  }

  const role: 'teacher' | 'student' =
    codeData.teacherId === user.uid ? 'teacher' : 'student';
  const displayName = sanitizeDisplayName(user);

  const batch = writeBatch(db);
  batch.set(doc(db, 'classrooms', classroomId, 'members', user.uid), {
    userId: user.uid,
    classroomId,
    displayName,
    role,
    totalXp: clampNumber(progress.totalXp, 0, 1000000),
    streakDays: clampNumber(progress.streakDays, 0, 10000),
    masteredCount: clampNumber(countMastered(progress), 0, 500),
    joinedAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  batch.set(doc(db, 'users', user.uid, 'enrollments', classroomId), {
    userId: user.uid,
    classroomId,
    title: codeData.title,
    bookId: codeData.bookId,
    joinCode,
    role,
    joinedAt: serverTimestamp(),
  });

  batch.update(doc(db, 'classrooms', classroomId), {
    memberCount: increment(1),
    updatedAt: serverTimestamp(),
  });

  try {
    await batch.commit();
    return {
      userId: user.uid,
      classroomId,
      title: codeData.title,
      bookId: codeData.bookId,
      joinCode,
      role,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `classrooms/${classroomId}`);
  }
}

export async function leaveClassroom(
  uid: string,
  classroomId: string
): Promise<void> {
  const batch = writeBatch(db);
  batch.delete(doc(db, 'classrooms', classroomId, 'members', uid));
  batch.delete(doc(db, 'users', uid, 'enrollments', classroomId));
  batch.update(doc(db, 'classrooms', classroomId), {
    memberCount: increment(-1),
    updatedAt: serverTimestamp(),
  });

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `classrooms/${classroomId}`);
  }
}

export async function loadClassroomDetail(classroomId: string): Promise<{
  classroom: ClassroomDoc;
  members: ClassroomMemberDoc[];
  announcements: ClassroomAnnouncementDoc[];
}> {
  try {
    const [classSnap, membersSnap, annSnap] = await Promise.all([
      getDoc(doc(db, 'classrooms', classroomId)),
      getDocs(
        query(collection(db, 'classrooms', classroomId, 'members'), limit(100))
      ),
      getDocs(
        query(
          collection(db, 'classrooms', classroomId, 'announcements'),
          orderBy('createdAt', 'desc'),
          limit(30)
        )
      ),
    ]);

    if (!classSnap.exists()) {
      throw new Error('This study circle no longer exists.');
    }

    const cData = classSnap.data();
    const classroom: ClassroomDoc = {
      id: classSnap.id,
      title: cData.title,
      description: cData.description || '',
      bookId: cData.bookId,
      joinCode: cData.joinCode,
      teacherId: cData.teacherId,
      teacherName: cData.teacherName,
      memberCount: typeof cData.memberCount === 'number' ? cData.memberCount : 1,
    };

    const members = membersSnap.docs
      .map((d) => d.data() as ClassroomMemberDoc)
      .sort((a, b) => b.totalXp - a.totalXp);

    const announcements = annSnap.docs.map((d) => {
      const a = d.data();
      const createdAtMs =
        a.createdAt && typeof a.createdAt.toMillis === 'function'
          ? a.createdAt.toMillis()
          : Date.now();
      return {
        id: d.id,
        classroomId: a.classroomId,
        authorId: a.authorId,
        authorName: a.authorName,
        title: a.title,
        body: a.body,
        stageId: a.stageId || '',
        createdAtMs,
      };
    });

    return { classroom, members, announcements };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `classrooms/${classroomId}`);
  }
}

export async function postClassroomAnnouncement(
  user: User,
  classroomId: string,
  input: { title: string; body: string; stageId: string }
): Promise<void> {
  const ref = doc(collection(db, 'classrooms', classroomId, 'announcements'));
  try {
    await setDoc(ref, {
      classroomId,
      authorId: user.uid,
      authorName: sanitizeDisplayName(user),
      title: input.title.trim().slice(0, 100),
      body: input.body.trim().slice(0, 600),
      stageId: input.stageId.slice(0, 64),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(
      error,
      OperationType.CREATE,
      `classrooms/${classroomId}/announcements/${ref.id}`
    );
  }
}

export async function removeClassroomAnnouncement(
  classroomId: string,
  announcementId: string
): Promise<void> {
  const path = `classrooms/${classroomId}/announcements/${announcementId}`;
  try {
    await deleteDoc(doc(db, 'classrooms', classroomId, 'announcements', announcementId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
