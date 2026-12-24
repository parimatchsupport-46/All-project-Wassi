> **DRAFT:** Naya external chat handoff abhi deployed/tested nahi hai. Firebase security rules aur Telegram delivery real environment mein verify hone se pehle live use na karein.

# Shared backend — HeavenCloud VPS

Node.js 22/24 LTS, PostgreSQL aur VPS ki private disk chahiye. `.env.example` me variables hain; real `.env` kabhi share/commit na karein. `UPLOAD_DIR` absolute private path ho, web root se bahar. Backend default 127.0.0.1:3000 par sunta hai; HTTPS reverse proxy aur domain configuration zaroori hai. API aur website origins configure karne honge.

Images private hain aur admin authentication ke baad preview/download hoti hain. Crorebet max 5 MB; Parimatch forms max 4 MB. Backend code update ho gaya hai lekin live VPS install/deploy aur real PostgreSQL + HTTPS end-to-end tests pending hain. Alag backup nahi hai; disk loss se data ja sakta hai. Backup/export/delete deferred hain; Telegram integration locally implemented hai, real deployment/test pending hai.

## Latest VPS update: chat
1. Apne existing `/opt/wassi-app/backend` mein updated backend source (`src/server.js` aur naya `src/chat.js`, plus package files agar badle hon) safely upload karein. Existing environment file, PostgreSQL data aur `/var/lib/wassi/uploads` ko overwrite/delete na karein. Alag downloaded ZIP mein manual edits hon to pehle compare karein.
2. Existing service environment mein `ALLOWED_ORIGINS` comma-separated exact HTTPS origins hon: admin aur har website ka origin (path/trailing slash ke bina). Existing `DATABASE_URL`, admin configuration aur `UPLOAD_DIR` preserve karein; credentials yahan ya Git mein na likhein.
3. VPS SSH par: `cd /opt/wassi-app/backend`, `npm ci --omit=dev`, phir `sudo systemctl restart wassi` (agar service ka actual naam `wassi` hai; alag ho to apna naam use karein). `sudo systemctl status wassi --no-pager` check karein. Env file edit karne ka tarika apni existing systemd configuration par depend karta hai.
4. App start par required PostgreSQL chat tables/index `CREATE TABLE IF NOT EXISTS` se banata hai; database role ko creation permission chahiye. Messages PostgreSQL mein aur image files private `UPLOAD_DIR` mein save hoti hain. Dono ka secure backup zaroori hai.
5. Updated admin aur tino websites deploy karein; browser se test user banakar text/image dono directions, complaint copy/order, login/logout aur image access check karein. Firebase-only chat supported nahi; browser-local demo chats migrate nahi hote. Mock testing real PostgreSQL/VPS verification nahi hai.

## Telegram and unread migration
Updated deployment mein `src/telegram.js`, `src/chat.js` aur `src/server.js` teenon upload karein, existing env aur data preserve karein, phir service restart karein. Startup chat table mein `unread` column add karta hai; existing chat rows ko unread nahi batata. Database role ko ALTER permission chahiye.
Admin Settings se complaint aur chat notifications ke bot token/chat ID alag save aur test hote hain. Tokens private PostgreSQL `app_settings` mein plain text stored hain; DB/VPS access aur backups secure rakhein. Notifications best-effort hain, retry queue nahi; real Telegram connectivity/configuration verify karein. Message text, images aur visitor details notification mein send nahi hote.

## Draft external chat handoff
`src/handoff.js` aur updated `src/server.js` required; PostgreSQL startup par `chat_handoffs` table/index create karta hai. Temporary profile 10 minutes ke liye hoti hai; token one-time hai aur expired entries periodically clean hoti hain. CORS `ALLOWED_ORIGINS` mein website aur `https://chat-with-help-center.vercel.app` origin chahiye. Pehle staging, authorization/rules tests aur backup; phir coordinated backend, external chat page/manager, rules aur website deploy. Abhi live test ya automatic VPS update complete nahi.
