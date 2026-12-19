# Parimatch project

This folder contains the Parimatch project imported from `https://github.com/parimatchsupport-46/parimatch-main-8740.git`.

- `Site/`: support website (React + Vite).
- `Blog/`: landing/blog website (React + Vite).
- `src/` and `public/`: combined legacy website.
- `chat-page/`: existing chat-page source.

The old Parimatch admin panel and its credentials file were removed. The shared admin panel lives separately at `../8740-admin/`.

The support site and combined website are configured to submit complaints to the shared Firebase project. See `../8740-admin/FIREBASE_SETUP.md` for configuration and security requirements; Firestore and Storage rules must be reviewed and deployed before live use. Existing data is not migrated automatically.
