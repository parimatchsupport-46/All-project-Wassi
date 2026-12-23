# Shared backend — HeavenCloud VPS

Node.js 22/24 LTS, PostgreSQL aur VPS ki private disk chahiye. `.env.example` me variables hain; real `.env` kabhi share/commit na karein. `UPLOAD_DIR` absolute private path ho, web root se bahar. Backend default 127.0.0.1:3000 par sunta hai; HTTPS reverse proxy aur domain configuration zaroori hai. API aur website origins configure karne honge.

Images private hain aur admin authentication ke baad preview/download hoti hain. Crorebet max 5 MB; Parimatch forms max 4 MB. Backend code update ho gaya hai lekin live VPS install/deploy aur real PostgreSQL + HTTPS end-to-end tests pending hain. Alag backup nahi hai; disk loss se data ja sakta hai. Telegram aur backup/export/delete deferred hain.
