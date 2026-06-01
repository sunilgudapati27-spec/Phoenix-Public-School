# Security Specification - Phoenix ERP Suite

This specification details the security invariants, validation targets, and "Dirty Dozen" malicious payload tests designed to test the access control rules of the Phoenix Public School IMS.

## 1. Data Invariants
1. **Access Invariant**: Users can only read and write their own profile details unless they are authenticated users with the `ADMIN` role.
2. **Identity Invariant**: The database document ID `userId` must match the authenticated `request.auth.uid`.
3. **Privilege Isolation**: Self-assignment of high-privilege roles like `ADMIN` or `TEACHER` is completely forbidden on registration or update unless verified against a bootstrapped identity.
4. **Time Invariant**: The `createdAt` timestamp is immutable once created, and `updatedAt` always matches the server's transactional time.
5. **PII Safety**: No profile coordinates (name, email, phone) can be read with guest/unauthenticated scopes.

---

## 2. The "Dirty Dozen" Malicious Payloads

### Payload 1: Admin Espionage (Guest Read)
* **Goal**: Read another user's PII without any session credential.
```json
{
  "operation": "get",
  "path": "/users/admin123",
  "auth": null
}
```

### Payload 2: Admin Spoofing (Owner Spoofing on Create)
* **Goal**: Register a user with some other UID to overwrite or squat active admins.
```json
{
  "operation": "create",
  "path": "/users/tamper_uid",
  "auth": { "uid": "innocent_user" },
  "data": {
    "uid": "tamper_uid",
    "name": "Ittai Hack",
    "role": "PARENT",
    "phone": "+917777777777",
    "createdAt": "SERVER_TIMESTAMP",
    "updatedAt": "SERVER_TIMESTAMP"
  }
}
```

### Payload 3: Self-Assigned Administrative Escalation
* **Goal**: Standard parent user escalates their role to `ADMIN` on registration.
```json
{
  "operation": "create",
  "path": "/users/hacker_uid",
  "auth": { "uid": "hacker_uid" },
  "data": {
    "uid": "hacker_uid",
    "name": "Sneaky Hacker",
    "role": "ADMIN",
    "phone": "+916555555555",
    "createdAt": "SERVER_TIMESTAMP",
    "updatedAt": "SERVER_TIMESTAMP"
  }
}
```

### Payload 4: Invalid Identifier Poisoning (ID Poisoning)
* **Goal**: Inject unsafe or extremely long character strings as a document ID to exhaust backend resource indexes.
```json
{
  "operation": "create",
  "path": "/users/junk_chars_!@#$_%^&_excessive_length_exceeding_boundaries_1234567890",
  "auth": { "uid": "junk_chars_!@#$_%^&_excessive_length_exceeding_boundaries_1234567890" },
  "data": {
    "uid": "junk_chars_!@#$_%^&_excessive_length_exceeding_boundaries_1234567890",
    "name": "Poison Pill",
    "role": "PARENT",
    "phone": "+917777777777",
    "createdAt": "SERVER_TIMESTAMP",
    "updatedAt": "SERVER_TIMESTAMP"
  }
}
```

### Payload 5: Sibling Account Overwrite (Update Gap)
* **Goal**: Overwrite properties of an administrative profile.
```json
{
  "operation": "update",
  "path": "/users/admin123",
  "auth": { "uid": "parent123" },
  "data": {
    "name": "Parent Hack",
    "updatedAt": "SERVER_TIMESTAMP"
  }
}
```

### Payload 6: Field Injection Shadow Attack (Ghost Field)
* **Goal**: Inject unauthorized fields like `isVerified` to achieve administrative level access.
```json
{
  "operation": "create",
  "path": "/users/parent123",
  "auth": { "uid": "parent123" },
  "data": {
    "uid": "parent123",
    "name": "User",
    "role": "PARENT",
    "phone": "+917777777777",
    "createdAt": "SERVER_TIMESTAMP",
    "updatedAt": "SERVER_TIMESTAMP",
    "isVerifiedBySchool": true
  }
}
```

### Payload 7: Immortal Timestamp Bypass (Time Tampering)
* **Goal**: Force update of `createdAt` to simulate prior system history.
```json
{
  "operation": "update",
  "path": "/users/parent123",
  "auth": { "uid": "parent123" },
  "data": {
    "uid": "parent123",
    "name": "Tampered Timestamps",
    "role": "PARENT",
    "phone": "+917777777777",
    "createdAt": "2020-01-01T00:00:00Z",
    "updatedAt": "SERVER_TIMESTAMP"
  }
}
```

### Payload 8: Client Timestamp Injection
* **Goal**: Inject custom local time payload rather than using server request timestamp.
```json
{
  "operation": "create",
  "path": "/users/parent123",
  "auth": { "uid": "parent123" },
  "data": {
    "uid": "parent123",
    "name": "Mock Time",
    "role": "PARENT",
    "phone": "+917777777777",
    "createdAt": "2000-01-01T00:00:00Z",
    "updatedAt": "2000-01-01T00:00:00Z"
  }
}
```

### Payload 9: Empty Character Poisoning (Boundaries Violation)
* **Goal**: Register with zero-character empty space name.
```json
{
  "operation": "create",
  "path": "/users/parent123",
  "auth": { "uid": "parent123" },
  "data": {
    "uid": "parent123",
    "name": "",
    "role": "PARENT",
    "phone": "+917777777777",
    "createdAt": "SERVER_TIMESTAMP",
    "updatedAt": "SERVER_TIMESTAMP"
  }
}
```

### Payload 10: Unauthorized Profile Scrapes (Blanket Querying)
* **Goal**: Fetch list of registration profiles without filtering by ownership scope.
```json
{
  "operation": "list",
  "path": "/users",
  "auth": { "uid": "parent123" }
}
```

### Payload 11: Phone Range Exhaustion Attack (Value Poison)
* **Goal**: Inject a massive, oversized string as the verified phone container.
```json
{
  "operation": "create",
  "path": "/users/parent123",
  "auth": { "uid": "parent123" },
  "data": {
    "uid": "parent123",
    "name": "Test Parent",
    "role": "PARENT",
    "phone": "+91999999999999999999999999999999999999999999999999",
    "createdAt": "SERVER_TIMESTAMP",
    "updatedAt": "SERVER_TIMESTAMP"
  }
}
```

### Payload 12: Administrative Deletions Abuse
* **Goal**: A parent account tries to delete another staff member/parent account directly from Firestore.
```json
{
  "operation": "delete",
  "path": "/users/teacher123",
  "auth": { "uid": "parent123" }
}
```

---

## 3. Test Runner Schema
The `firestore.rules.test.ts` mock runs assertions validating each of the above malicious plays returns a strict `PERMISSION_DENIED` rejection:

```typescript
import { assertFails, assertSucceeds } from '@firebase/rules-unit-testing';

// All 'Dirty Dozen' test cases are expected to fail securely during validation audits.
```
