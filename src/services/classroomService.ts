import { requireAccountClient, type AccountUser as User } from '../account';
import type { StudentProgress } from '../types';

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


function normalizeError(error: unknown): never {
  const e=error as {message?: string; code?: string};
  if (e?.message?.startsWith('Rusukh: ')) throw new Error(e.message.slice(8));
  if(e?.code==='42501') throw new Error('You do not have permission for this action.');
  throw new Error('The account service could not complete this request. Please try again.');
}
async function rpc<T>(name:string,args:Record<string,unknown>={}):Promise<T>{
  const {data,error}=await requireAccountClient().rpc(name,args);
  if(error) normalizeError(error);
  return data as T;
}
function safeProgress(progress:StudentProgress):StudentProgress{
  return {...progress, stageNotes:Object.fromEntries(Object.entries(progress.stageNotes).slice(0,160).map(([k,v])=>[k,v.slice(0,2000)])),activityLog:Object.fromEntries(Object.entries(progress.activityLog).slice(-180))};
}
function stats(progress:StudentProgress){
  return {p_xp:Math.min(1000000,Math.max(0,Math.round(progress.totalXp||0))),p_streak:Math.min(10000,Math.max(0,Math.round(progress.streakDays||0))),p_mastered:Math.min(10000,Object.values(progress.stageProgress).filter(s=>s.masteryLevel>=3).length)};
}
export async function loadUserCloudProgress(uid:string):Promise<Partial<StudentProgress>|null>{
  const {data,error}=await requireAccountClient().from('rusukh_progress').select('data').eq('user_id',uid).maybeSingle();
  if(error)normalizeError(error);
  return data?.data as Partial<StudentProgress>|null ?? null;
}
export async function saveUserCloudProgress(user:User,progress:StudentProgress,_existsAlready:boolean):Promise<void>{
  const {error}=await requireAccountClient().from('rusukh_progress').upsert({user_id:user.uid,data:safeProgress(progress),updated_at:new Date().toISOString()},{onConflict:'user_id'});
  if(error)normalizeError(error);
}
export async function listUserEnrollments(_uid:string):Promise<UserEnrollmentDoc[]>{return rpc('rusukh_enrollments');}
export async function syncMemberSnapshots(_user:User,_enrollments:UserEnrollmentDoc[],progress:StudentProgress):Promise<void>{await rpc('rusukh_snapshot',stats(progress));}
export async function createClassroom(_user:User,input:{title:string;description:string;bookId:string},progress:StudentProgress):Promise<UserEnrollmentDoc>{
  return rpc('rusukh_create_circle',{p_title:input.title.trim(),p_description:input.description.trim(),p_book:input.bookId,...stats(progress)});
}
export async function joinClassroomByCode(_user:User,rawCode:string,progress:StudentProgress):Promise<UserEnrollmentDoc>{
  const code=rawCode.trim().toUpperCase();
  if(!/^[A-Z0-9]{8}$/.test(code))throw new Error('Enter the 8-character invitation code.');
  const result=await rpc<UserEnrollmentDoc|null>('rusukh_join_circle',{p_code:code,...stats(progress)});
  if(!result)throw new Error('This code could not be used. Check the code or wait before trying again.');
  return result;
}
export async function leaveClassroom(_uid:string,classroomId:string):Promise<void>{await rpc('rusukh_leave_circle',{p_circle:classroomId});}
export async function loadClassroomDetail(classroomId:string):Promise<{classroom:ClassroomDoc;members:ClassroomMemberDoc[];announcements:ClassroomAnnouncementDoc[]}>{return rpc('rusukh_circle_detail',{p_circle:classroomId});}
export async function postClassroomAnnouncement(_user:User,classroomId:string,input:{title:string;body:string;stageId:string}):Promise<void>{
  await rpc('rusukh_announce',{p_circle:classroomId,p_title:input.title.trim(),p_body:input.body.trim(),p_stage:input.stageId});
}
export async function removeClassroomAnnouncement(classroomId:string,announcementId:string):Promise<void>{await rpc('rusukh_remove_announcement',{p_circle:classroomId,p_announcement:announcementId});}
