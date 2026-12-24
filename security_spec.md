# IDEN TERRA — Security Specification (Phase 0)

## 1. Data Invariants
1. **Default-Deny Baseline:** Every collection path not explicitly allowed is denied for both read and write.
2. **Admin Authorization:** Only authenticated users with `request.auth.token.email_verified == true` AND either the bootstrapped owner email (`alansarang20@gmail.com`) or a trusted document in `/admins/{request.auth.uid}` may mutate catalog entities (`products`, `product_pricing`, `balcony_gardens`, `plant_guides`, `media_assets`, `store_meta`, `admins`) or read/update PII (`orders`, `inquiries`).
3. **Public Product Visibility (`hidden`):** Non-admin visitors can only `get` or `list` `/products/{productId}` documents where `resource.data.hidden != true`.
4. **Public Price Privacy (`showPrice`):** When `showPrice == false`, the public product document carries `price: 0` and the real stored price is kept in `/product_pricing/{productId}`, readable and writable strictly by admins.
5. **Balcony Garden Publication State:** Non-admin visitors can only `get` or `list` `/balcony_gardens/{gardenId}` documents where `resource.data.status == 'Published'`.
6. **PII Isolation:** `/orders/{orderId}` and `/inquiries/{inquiryId}` allow unauthenticated `create` only with strict schema validation and `status == 'New'`, while `get`, `list`, `update`, and `delete` are strictly admin-only.
7. **Temporal & ID Integrity:** All document IDs match `^[a-zA-Z0-9_\-]+$` (`<= 128` chars), and all `createdAt` (on create for server-timestamped docs) and `updatedAt` (on create/update) equal `request.time`.
8. **Image Upload Hygiene:** `/media_assets/{assetId}` accepts only `image/jpeg`, `image/webp`, or `image/png` data URLs starting with `data:image/` and strictly under `450000` bytes.

## 2. The "Dirty Dozen" Attack Payloads (All Must Return `PERMISSION_DENIED`)
1. **Unauthenticated Product Create:** Anonymous `setDoc('/products/prod-evil', ...)` -> Denied (`isAdmin()`).
2. **Non-Admin Self-Promotion:** Signed-in non-admin `setDoc('/admins/' + uid, { uid, email, role: 'admin', createdAt: request.time })` -> Denied (`isAdmin()`).
3. **Unverified Admin Email Spoof:** Auth token with `email: 'alansarang20@gmail.com'` and `email_verified: false` reading `/orders` -> Denied (`email_verified == true`).
4. **Anonymous Read of Hidden Product:** Unauthenticated `getDoc('/products/prod-hidden')` where `hidden: true` -> Denied.
5. **Anonymous Read of Hidden Price:** Unauthenticated `getDoc('/product_pricing/prod-1')` -> Denied.
6. **Anonymous Read of Draft Balcony Garden:** Unauthenticated `getDoc('/balcony_gardens/bg-draft')` where `status: 'Draft'` -> Denied.
7. **Anonymous List of Customer Orders (PII Leak):** Unauthenticated `getDocs('/orders')` -> Denied.
8. **Anonymous List of Customer Inquiries (PII Leak):** Unauthenticated `getDocs('/inquiries')` -> Denied.
9. **Shadow Field Injection on Order Create:** Anonymous `setDoc('/orders/ord-1', { ...validOrder, isPaid: true })` -> Denied (`hasOnly`).
10. **Status Shortcutting on Order Create:** Anonymous `setDoc('/orders/ord-2', { ...validOrder, status: 'Completed' })` -> Denied (`status == 'New'`).
11. **Oversized ID Poisoning:** Admin `setDoc('/products/' + 'a'.repeat(200), validProduct)` -> Denied (`isValidId`).
12. **Client-Side Timestamp Forgery / Invalid Media URL:** Admin `setDoc('/media_assets/m-1', { id: 'm-1', contentType: 'image/png', dataUrl: 'javascript:alert(1)', createdAt: request.time })` -> Denied (`matches('^data:image/(jpeg|webp|png);base64,')`).

## 3. Manual / Rules Test Verification Checklist
- Run ESLint with `@firebase/eslint-plugin-security-rules` against `DRAFT_firestore.rules` and `firestore.rules` (must produce 0 errors).
- Execute live/browser verification for unauthenticated redirect to `/admin/login`, admin sign-in, product/garden/guide CRUD, hidden-price & hidden-product visibility, PII write-only behavior, and reload persistence.
