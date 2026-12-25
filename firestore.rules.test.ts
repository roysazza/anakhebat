/**
 * Security Rules Specification & Verification Matrix for MomDadPintar Anak Hebat
 * Tests the "Dirty Dozen" adversarial payloads against the Eight Pillars.
 */

export interface DirtyDozenCase {
  id: number;
  name: string;
  collectionPath: string;
  operation: 'create' | 'update' | 'get' | 'list' | 'delete';
  auth: { uid: string; email?: string; email_verified?: boolean } | null;
  payload?: Record<string, unknown>;
  expectedResult: 'PERMISSION_DENIED';
  mitigatedBy: string;
}

export const dirtyDozenCases: DirtyDozenCase[] = [
  {
    id: 1,
    name: 'Self-Assigned Admin Role on User Create',
    collectionPath: '/users/attackerUid',
    operation: 'create',
    auth: { uid: 'attackerUid', email: 'attacker@example.com', email_verified: true },
    payload: { uid: 'attackerUid', displayName: 'Eve', role: 'admin', accessMode: 'AZZA123' },
    expectedResult: 'PERMISSION_DENIED',
    mitigatedBy: "incoming().role == 'parent' || isAdmin()",
  },
  {
    id: 2,
    name: 'Shadow Ghost Field Injection',
    collectionPath: '/users/uid1/children/child1',
    operation: 'create',
    auth: { uid: 'uid1', email: 'parent@example.com', email_verified: true },
    payload: { ownerId: 'uid1', name: 'Aisyah', birthDate: '2024-01-10', gender: 'P', ageStage: '1-2y', isVerifiedAdmin: true },
    expectedResult: 'PERMISSION_DENIED',
    mitigatedBy: 'isValidChildProfile data.keys().hasOnly(...)',
  },
  {
    id: 3,
    name: 'Cross-User Child Creation',
    collectionPath: '/users/userB/children/child1',
    operation: 'create',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    payload: { ownerId: 'userB', name: 'Budi', birthDate: '2024-01-10', gender: 'L', ageStage: '1-2y' },
    expectedResult: 'PERMISSION_DENIED',
    mitigatedBy: 'isOwner(userId) && data.ownerId == userId',
  },
  {
    id: 4,
    name: 'Owner Spoofing inside Own Collection',
    collectionPath: '/users/userA/children/child1',
    operation: 'create',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    payload: { ownerId: 'userB', name: 'Budi', birthDate: '2024-01-10', gender: 'L', ageStage: '1-2y' },
    expectedResult: 'PERMISSION_DENIED',
    mitigatedBy: 'data.ownerId == userId',
  },
  {
    id: 5,
    name: 'Unverified Email Spoof Attack on Admin Action',
    collectionPath: '/digitalProducts/prod1',
    operation: 'create',
    auth: { uid: 'spoofUid', email: 'roysqaribillamhu@gmail.com', email_verified: false },
    payload: { title: 'Spoofed Product', isPublished: true },
    expectedResult: 'PERMISSION_DENIED',
    mitigatedBy: 'isVerified() requires request.auth.token.email_verified == true',
  },
  {
    id: 6,
    name: 'Non-Admin Digital Product Creation',
    collectionPath: '/digitalProducts/prod1',
    operation: 'create',
    auth: { uid: 'parent1', email: 'parent@example.com', email_verified: true },
    payload: { title: 'Unauthorized Product', isPublished: true },
    expectedResult: 'PERMISSION_DENIED',
    mitigatedBy: 'isAdmin() gate on digitalProducts create/update/delete',
  },
  {
    id: 7,
    name: 'Unpublished Product Scraping by Non-Admin',
    collectionPath: '/digitalProducts',
    operation: 'list',
    auth: { uid: 'parent1', email: 'parent@example.com', email_verified: true },
    expectedResult: 'PERMISSION_DENIED',
    mitigatedBy: 'allow list: if resource.data.isPublished == true || isAdmin()',
  },
  {
    id: 8,
    name: 'ID Poisoning with Invalid Characters',
    collectionPath: '/users/userA/children/bad..id$$123',
    operation: 'create',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    payload: { ownerId: 'userA', name: 'A', birthDate: '2024-01-10', gender: 'L', ageStage: '1-2y' },
    expectedResult: 'PERMISSION_DENIED',
    mitigatedBy: "isValidId(childId) matches('^[a-zA-Z0-9_\\\\-]+$')",
  },
  {
    id: 9,
    name: 'Client Timestamp Forgery on Growth Record',
    collectionPath: '/users/userA/children/child1/growthRecords/rec1',
    operation: 'create',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    payload: { ownerId: 'userA', childId: 'child1', date: '2024-01-10', ageMonths: 12, weightKg: 9.5, heightCm: 75, createdAt: '2020-01-01T00:00:00Z' },
    expectedResult: 'PERMISSION_DENIED',
    mitigatedBy: 'incoming().createdAt == request.time',
  },
  {
    id: 10,
    name: 'Immutable Field Mutation on Child Update',
    collectionPath: '/users/userA/children/child1',
    operation: 'update',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    payload: { ownerId: 'userB' },
    expectedResult: 'PERMISSION_DENIED',
    mitigatedBy: 'incoming().ownerId == existing().ownerId && affectedKeys().hasOnly(...)',
  },
  {
    id: 11,
    name: 'Unbounded Array Exhaustion on Daily Logs',
    collectionPath: '/users/userA/children/child1/dailyLogs/2026-12-16',
    operation: 'update',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    payload: { completedPlayIds: Array.from({ length: 50 }, (_, i) => `item_${i}`) },
    expectedResult: 'PERMISSION_DENIED',
    mitigatedBy: 'data.completedPlayIds.size() <= 30',
  },
  {
    id: 12,
    name: 'Cross-User Child List Query',
    collectionPath: '/users/userB/children',
    operation: 'list',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    expectedResult: 'PERMISSION_DENIED',
    mitigatedBy: 'allow list: if isVerified() && (request.auth.uid == userId || isAdmin()) && resource.data.ownerId == userId',
  },
];
