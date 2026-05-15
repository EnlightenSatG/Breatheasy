# Security Specification for BreatheEasy

## Data Invariants
1. A User Profile must belong to the authenticated user (`userId == auth.uid`).
2. A User Profile cannot be created without a valid child name and age.
3. Risk assessments must be associated with the user who triggered them.
4. Users can only read and write their own profile and assessment history.
5. Critical medical fields like `currentCondition` must match the defined schema.
6. Identity (UID) fields are immutable after creation.
7. Timestamps must be handled by the server (`request.time`).

## The "Dirty Dozen" Payloads

1. **Identity Spoofing**: Attempt to create a profile for another user's UID.
2. **Access Breach**: User B attempts to read User A's medical profile.
3. **Malicious ID**: Attempt to create a document with a 1MB junk string as the document ID.
4. **Shadow Field**: Attempt to inject `isVerified: true` into a profile update.
5. **Schema Violation**: Setting `currentCondition` to a value not in the enum (e.g., "dying").
6. **Denial of Wallet**: Attempt to list all users' profiles without filtering by `userId`.
7. **Type Poisoning**: Sending a string for the `age` field.
8. **Resource Exhaustion**: Sending a 500KB string in the `triggers` array.
9. **Timestamp Fraud**: Client providing a future `updatedAt` value.
10. **State Shortcutting**: Attempt to manually override the `riskLevel` of a record without the system calculating it (if restricted).
11. **Orphaned Record**: Creating an assessment record in a user path that doesn't exist.
12. **PII Blanket Read**: Unauthenticated user trying to get a user's details.

## The Test Runner (Plan)
We will use the `@firebase/rules-unit-testing` framework pattern to verify these. All "Dirty Dozen" payloads must return `PERMISSION_DENIED`.

---
## 8 Pillars Evaluation

| Feature | Enforcement Level |
|---------|-------------------|
| Master Gate | Relational check at `users/{userId}` |
| Validation Blueprints | `isValidProfile()` and `isValidAssessment()` defined |
| Path Variable Hardening | `isValidId(userId)` applied |
| Tiered Identity Logic | Only owner can write |
| Total Array Guarding | `triggers.size() <= 10` |
| PII Isolation | Reads restricted strictly to owner |
| Atomicity | N/A for this simple model |
| Secure List Queries | Assessments list enforced by `userId` |

---
## Validation Helpers Draft (Internal)
`isValidProfile(data)` will check:
- `data.name is string && data.name.size() < 100`
- `data.age is number`
- `data.userId == request.auth.uid`
- `data.currentCondition in ['stable', 'mild', 'moderate', 'severe']`
