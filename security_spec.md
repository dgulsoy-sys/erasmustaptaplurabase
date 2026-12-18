# Security Specification — İGMO Erasmus+ Portal

## 1. Data Invariants
1. **Public Projects (`/projects/{projectId}`)**: Readable by anyone (`get`, `list`). Creatable, updatable, and deletable exclusively by a verified `isAdmin()` user whose `request.auth.uid` matches `authorId` on create and preserves immutable `authorId` and `createdAt` on update.
2. **Public Announcements (`/announcements/{announcementId}`)**: Readable by anyone (`get`, `list`). Creatable, updatable, and deletable exclusively by a verified `isAdmin()` user.
3. **PII-Isolated Partnership Inquiries (`/partnerships/{inquiryId}`)**: Prospective partner schools may `create` a validated inquiry with `status == 'new'` and server timestamps (`createdAt == request.time`, `updatedAt == request.time`). Reading (`get`, `list`), updating (`update`), and deleting (`delete`) inquiries are strictly restricted to `isAdmin()` so partner emails and messages cannot be leaked.
4. **Admin Allowlist (`/admins/{uid}`)**: A signed-in user may only `get` their own document (`request.auth.uid == uid`). Client writes and `list` queries are completely denied.
5. **Global Catch-All**: Any unmatched path is denied (`allow read, write: if false;`).

## 2. Dirty Dozen Adversarial Payloads (Must Fail with PERMISSION_DENIED)
1. **Shadow Field Injection on Inquiry Create**: Including `"isVerified": true` or `"role": "admin"` on `/partnerships`. Blocked by `keys().hasOnly(...)`.
2. **Status Pre-Approval on Inquiry Create**: Submitting `/partnerships` with `"status": "accepted"`. Blocked by `incoming().status == 'new'`.
3. **Spoofed Email Admin Access**: Reading `/partnerships` with `email: "gulsoydaglar@gmail.com"` and `email_verified: false`. Blocked by `request.auth.token.email_verified == true`.
4. **Non-Admin Inquiry List Scraping**: Unauthenticated or non-admin user calling `getDocs(collection(db, 'partnerships'))`. Blocked by `allow list: if isAdmin()`.
5. **Non-Admin Project Tampering**: Non-admin user creating or updating `/projects`. Blocked by `isAdmin()`.
6. **Spoofed `authorId` on Project Create**: Admin passing another user's UID in `authorId`. Blocked by `incoming().authorId == request.auth.uid`.
7. **Forged Client Timestamp on Create**: Sending a past/future `createdAt` instead of `serverTimestamp()`. Blocked by `incoming().createdAt == request.time`.
8. **Immutable Field Overwrite on Update**: Modifying `authorId` or `createdAt` on an existing project. Blocked by `incoming().authorId == existing().authorId && incoming().createdAt == existing().createdAt`.
9. **Resource Exhaustion / Giant String**: Submitting a 100KB `message` or `title`. Blocked by `.size() <= MAX` on every string field.
10. **Path ID Poisoning**: Creating `/projects/` with a 500-char or symbol-laden ID. Blocked by `isValidId(projectId)`.
11. **Value Poisoning on Update**: Updating `status` on `/partnerships` to an invalid type/value (`"hacked"` or `true`). Blocked by `isValidPartnershipInquiry(incoming())`.
12. **Self-Assigned Admin Escalation**: Writing `/admins/{myUid}` with `{ role: "admin" }`. Blocked by `allow write: if false;`.
