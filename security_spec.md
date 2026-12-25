# Security Specification — MomDadPintar Anak Hebat

## 1. Data Invariants
1. **User Isolation & Role Integrity**: A user document `/users/{userId}` can only be created or read by `userId == request.auth.uid` (or an `isAdmin()`), and a non-admin user cannot self-assign `role: "admin"` during creation or escalate `role` during updates.
2. **Master Gate Child Ownership**: Any document under `/users/{userId}/children/{childId}` and its subcollections (`growthRecords`, `checklistProgress`, `dailyLogs`) requires `userId == request.auth.uid`, `isValidId(...)`, verified email (`request.auth.token.email_verified == true`), and parent existence (`exists(/databases/$(database)/documents/users/$(userId))`) or child existence (`exists(/databases/$(database)/documents/children...)`).
3. **Immutable Ownership & Timestamps**: `ownerId`, `childId`, `uid`, and `createdAt` are immutable after creation; `createdAt` and `updatedAt` must equal `request.time`.
4. **Admin-Only Digital Product Mutation**: `/digitalProducts/{productId}` can only be created, updated, or deleted by `isAdmin()` (`roysqaribillamhu@gmail.com` with `email_verified == true` or document in `/admins/{uid}`). Non-admin signed-in users can only read `isPublished == true` items.
5. **Bounded Arrays & Strict String Sizes**: All strings enforce `.size() <= maxLength`; all arrays (`completedPlayIds`, `completedMealIds`, `highlights`) enforce `.size() <= MAX` and first-element type validation.

## 2. The "Dirty Dozen" Attack Payloads (All Must Return PERMISSION_DENIED)
1. **Self-Assigned Admin Role**: `POST /users/attackerUid` with `{ uid: "attackerUid", displayName: "Eve", role: "admin", accessMode: "AZZA123", createdAt: request.time, updatedAt: request.time }` by non-admin.
2. **Shadow Ghost Field**: `POST /users/uid1/children/child1` adding `{ ..., isVerifiedAdmin: true }`.
3. **Cross-User Child Creation**: User A creating `/users/userB/children/child1` with `ownerId: "userB"`.
4. **Owner Spoofing**: User A creating `/users/userA/children/child1` with `ownerId: "userB"`.
5. **Unverified Email Spoof**: Request where `request.auth.token.email == "roysqaribillamhu@gmail.com"` but `request.auth.token.email_verified == false` attempting to create `/digitalProducts/prod1`.
6. **Non-Admin Product Creation**: Regular signed-in parent creating `/digitalProducts/prod1`.
7. **Unpublished Product Scraping**: Regular signed-in parent running `get` or `list` on `/digitalProducts` where `isPublished == false`.
8. **ID Poisoning**: Creating `/users/userA/children/invalid..id$$123` violating `^[a-zA-Z0-9_\-]+$`.
9. **Client Timestamp Forgery**: Creating a `growthRecord` with `createdAt: "2020-01-01T00:00:00Z"` instead of `request.time`.
10. **Immutable Field Mutation**: Updating `child1` to change `ownerId` or `createdAt`.
11. **Unbounded Array Exhaustion**: Updating `dailyLogs` with 50 items in `completedPlayIds` (limit is 30).
12. **PII / Cross-User Read**: User A calling `get` or `list` on `/users/userB/children`.
