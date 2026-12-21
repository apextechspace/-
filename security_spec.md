# Al-Mutun Security Specification

## Data Invariants
1. A `users/{userId}` document may only be read, created, or updated by the verified authenticated user matching `userId`. It contains email PII and must never be readable by other users or listed.
2. A `classrooms/{classroomId}` document must have `teacherId == request.auth.uid` on create, immutable `teacherId` and `createdAt`, a valid uppercase `joinCode` (`^[A-Z0-9]{6,8}$`), and no PII fields.
3. A `classrooms/{classroomId}/members/{memberId}` document can only be read by current members or the classroom teacher. A user may only assign themselves `role: "teacher"` if they are the `teacherId` of the parent classroom; otherwise `role` must be `"student"`.
4. A `classrooms/{classroomId}/announcements/{announcementId}` document may only be read by classroom members/teacher, and only created or deleted by the classroom `teacherId`.
5. All timestamps (`createdAt`, `updatedAt`, `joinedAt`) must equal `request.time`.
6. All document IDs must satisfy `^[a-zA-Z0-9_\\-]+$` and length `<= 128`.

## Dirty Dozen Adversarial Payloads
1. Unauthenticated read on `/users/{uid}` -> DENIED
2. Authenticated cross-user read on `/users/{otherUid}` -> DENIED
3. Unverified email (`email_verified: false`) create on `/users/{uid}` -> DENIED
4. Shadow field injection (`isAdmin: true`) on `/users/{uid}` create -> DENIED
5. Client-spoofed `createdAt` timestamp on `/classrooms/{id}` create -> DENIED
6. Identity spoofing (`teacherId: otherUid`) on `/classrooms/{id}` create -> DENIED
7. Invalid/oversized ID poisoning (`1500` chars) on `/classrooms/{badId}` -> DENIED
8. Self-promotion to `role: "teacher"` on `/classrooms/{id}/members/{studentUid}` create -> DENIED
9. Updating `role` field on existing member record -> DENIED
10. Non-member reading `/classrooms/{id}/members/{otherUid}` -> DENIED
11. Student creating announcement in teacher's classroom -> DENIED
12. Value poisoning (`totalXp: "infinite"` or `title` > 80 chars) on update -> DENIED
