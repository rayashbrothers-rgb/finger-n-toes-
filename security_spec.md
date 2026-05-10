# Security Specification - Fingers N Toes

## Data Invariants
- A booking must have a name, phone, service, date, time, status ('pending'), and createdAt (server timestamp).
- Only admins can read the bookings collection.
- Admins are authenticated users whose UID exists in the `/admins/` collection.

## 8 Pillars Implementation Plan
1. **Master Gate**: Sub-collections (if any) will check parent ownership.
2. **Validation Blueprints**: `isValidBooking` will check fields and types.
3. **ID Hardening**: Check doc IDs if necessary.
4. **Tiered Identity**: Public can only 'create'. Admins can 'read', 'list', 'update', 'delete'.
5. **Array Guarding**: Not using arrays for potentially large lists.
6. **PII Isolation**: Bookings contain PII, so read access is strictly for admins.
7. **Atomicity**: Increments or related writes if any.
8. **Secure List Queries**: List rules will enforce admin check.

## The Dirty Dozen Payloads (to be blocked)
1. Creating a booking as an admin (status: 'confirmed' on create).
2. Creating a booking without a name.
3. Creating a booking with a fake 'createdAt' timestamp.
4. Reading bookings as a non-authenticated user.
5. Reading bookings as an authenticated non-admin user.
6. Updating a booking as a non-admin.
7. Deleting a booking as a non-admin.
8. Injecting a massive string into the 'notes' field.
9. Creating a booking with a status other than 'pending'.
10. Spoofing admin status by writing to the 'admins' collection.
11. Bypassing size limits for strings.
12. Listing all admins.
