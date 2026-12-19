# Project Instructions and Details

## Repository
- GitHub: https://github.com/parimatchsupport-46/All-project-Wassi.git
- Workspace: `/home/user/All-project-Wassi`

## User-provided requirements
- Crorebet is currently the only project; work on it for now. More projects may be added later.
- Each project must have its own folder containing its own files and folders, as with `crorebet/`.
- `8740-admin/` is a separate top-level folder for the shared admin panel and all its files.
- The shared admin panel should manage data for all projects, be designed only for mobile screens, and have a clean, polished UI with multiple features.
- All projects should use the same Firebase project.
- The two previous Crorebet admin panels were removed. The new shared panel is in `8740-admin/`.
- Build the admin panel with React + Vite, separate page files, a mobile app-like UI and consistent components and colours.
- Use Coolicons (https://github.com/krystonschwarze/coolicons.git) if needed for icons.
- Crorebet is the first managed project; future projects will need separate data models and access rules.
- Crorebet's Live Chat destination is configured in the admin panel. The website reads the HTTPS URL from Firestore document `projects/crorebet/settings/liveChat`, field `url`; configure public read and restricted admin write access with Firebase Security Rules before enabling it.
- The user has now requested a working React + Vite admin and a shared Firebase project. Use project `all-project-19-18994` for both the Crorebet site and admin; Firebase-side authentication and security rules must be configured before live access works.
- Admin design should be iOS-inspired, clean, softly 3D, and light mode only.
- The 8740 Admin logo is the Coolicons rocket icon supplied by the user, displayed in green. Use consistent native-sized icons in the panel.
- Admin dashboard project cards show Parimatch, Crorebet and Statkbet as demo placeholders; the user will provide real logos later. These cards are not live project integrations.
- Complaint details should offer copy buttons with visible feedback for mobile number, email ID and a separate Code field. The actual Code field will be added to the project later as instructed; do not use the legacy game-password field as this code.
- Complaint information should reflect all fields actually submitted for the applicable project and complaint form, including attachments; future projects need their own field mappings and end-to-end verification when connected.
- Button/option errors should appear in a side-sliding, non-layout-shifting popup, rather than inline; repeat on each failed action.
- Recent requests should identify their project, and each project should have a distinct colour based on its actual UI. Crorebet uses its existing yellow; Parimatch and Statkbet currently have temporary demo colours until their actual UIs are available. Keep the iOS-inspired UI crisp, legible and colourful rather than washed out.
- Use a balanced mix of rounded and sharper card shapes; buttons should have crisp colours and only slightly rounded corners. Home project cards should be full-width, one per line, with room for project details.
- Home project cards should be larger than regular cards and show clear project details and status: green dot = active, red = inactive, amber = problem. No real project status monitoring is currently implemented; show status as unknown rather than inventing it.
- The admin Settings page needs Telegram channel notifications for new complaints/requests, configured by bot token and chat ID. Telegram integration is not connected yet; a future implementation requires a trusted server/backend to store secrets and send notifications, not browser-side bot tokens.
- Admin login uses Firebase Authentication; the authorized Firebase user UID is `rAgVao9W4sPqQ7XwnaThRRsCv422`. The Firebase web configuration and UID are not login credentials. Enforce this UID with Firestore rules as well as the UI. Firebase setup and security details belong in `8740-admin/FIREBASE_SETUP.md`.
- Parimatch repository https://github.com/parimatchsupport-46/parimatch-main-8740.git is in `parimatch/`; the combined root app and `Site/` use the shared Firebase project and `parimatch_complaints` collection. Parimatch password inputs were replaced with Code at the user's request. Sensitive attachments are intended for Firebase Storage with admin-only reads; Firestore and Storage rules must be reviewed, tested and deployed separately.
- The old admin panel within Parimatch and its associated credentials file have been removed; use only the separate shared `8740-admin/` panel.
