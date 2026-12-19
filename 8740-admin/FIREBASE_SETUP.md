# Firebase setup and settings

Both the Crorebet website (`crorebet/js/firebase-config.js`) and the React admin (`src/lib/firebase.js`) are configured for Firebase project `all-project-19-18994`. A Firebase web config is public application configuration, not an administrator login, and must not be used as a secret. Security depends on Authentication, authorization and Firestore Security Rules.

## Enable the project
1. In Firebase Console, confirm that the specified web app and **Cloud Firestore** exist, and enable **Authentication → Sign-in method → Email/Password**.
2. Under Authentication → Users, create the administrator's own email/password. Do not put passwords in source code. These credentials are different from the web app's Firebase config.
3. Add each deployed admin domain to Authentication → Settings → Authorized domains. Firebase Auth must permit the actual preview/deployment domain as well. Host the admin on HTTPS.
4. The administrator UID supplied by the user is `rAgVao9W4sPqQ7XwnaThRRsCv422`. The React app checks this UID after Firebase sign-in. **This client check is not security:** the example Firestore Rules also check this UID. Review and deploy appropriately adapted rules so other Firebase users cannot read complaints or change settings. Sign in using the email and password assigned to this Firebase user; the UID and Firebase web config are not login credentials.
5. Review `firestore.rules.example`, adapt it to all of your existing apps/rules and test using the Firebase Emulator Suite before deploying it in the Firebase Console. It restricts complaint reads/status updates to the authorized UID and permits public creation and public Live Chat URL reads. It is an example, **not deployed by this repository**. Do not overwrite existing rules without checking their effects. Test all three forms, unauthorized access, admin access, status updates and Live Chat.
6. App Check, rate limiting, audit logging and server-side validation/abuse prevention are recommended: allowing unauthenticated complaint creation can be abused. Do not deploy publicly before a security review.

## Data paths
- Crorebet forms create documents under top-level `complaints`; admin reads the same collection. Existing records in a different Firebase project or visitor localStorage are **not automatically migrated**. The top-level collection is treated as Crorebet; future projects need project isolation, data models and rules before connecting.
- Live Chat URL: document `projects/crorebet/settings/liveChat`, `url` field. Admin writes only HTTPS URLs. Website reads the same field. Rules must permit public read and admin-only write.
- Images are currently resized JPEG thumbnails saved in Firestore, not original uploaded files. No original-file storage is configured. Large documents can hit Firestore limits.
- The existing complaint forms request a game password and save it as `code`. This is sensitive credential data and must not be collected in production. Remove the field and securely review/remove existing values before enabling production. The admin currently shows this existing field to match the current form; it is **not** the planned separate support code.

## Telegram notifications
Not implemented/connected yet. A trusted backend or Cloud Function must securely store the Telegram bot token (e.g. Secret Manager) and send messages when a new complaint is created. Give the bot permission to post in the target channel. Add authorization for changing chat settings, deduplication, retries and message privacy protections. Do not put bot tokens in the website, admin JavaScript, public Firestore documents or this repository.

## Run / deploy admin
From `8740-admin`, run `npm install`, then `npm run dev`; use the printed local/preview address. `npm run build` creates the production bundle. Deploy `8740-admin` as a separate Vite app; configure SPA fallback routing (a Vercel rewrite is included). Both apps should use the same Firebase project. Firebase account creation, Firestore rules, authorized domains and Telegram are not changed automatically by this repository.

## Parimatch project
- `parimatch/` contains the imported project. Its combined root Vite app and `Site/` Vite app now use the same Firebase configuration. Both send complaints to `parimatch_complaints`; account-password inputs were replaced with a separate Code field.
- Documents are uploaded to Firebase Storage under random `parimatch-attachments/` paths. The admin downloads them using authenticated Firebase Storage SDK access. They must never be made public or served through a public download URL.
- Review and merge the Parimatch rules in `firestore.rules.example` into your deployed Firestore rules, and review/merge `storage.rules.example` into Firebase Storage Rules. **Neither set was deployed automatically.** Without both, the new forms and attachments cannot work. Preserve any other applications' rules. Test rules with the emulator before publishing.
- Enable Firebase Storage in the console. Direct browser `getBytes` access may require appropriate bucket CORS configuration for the admin origin. Configure only the required origins using a trusted administrator account.
- Public file upload can be abused. Add App Check, rate limits, server-side malware scanning, lifecycle/retention management, and an authenticated backend before production. Uploads and document creation are not a transaction: failed or abandoned submissions may leave orphaned files; clean those through a trusted backend only. Review privacy, consent, and retention for identity documents. Old central-backend credentials found in the imported project should be reviewed and rotated; do not expose or reuse them. The imported legacy Admin folder and its credentials file were removed; the shared admin is `8740-admin/`. Removing files does not revoke any previously exposed credentials.
- Legacy records in the old service or browser localStorage are not automatically migrated. Parimatch's public “All Complains” page now shows only local receipt metadata, not a public query of everyone’s private records.
