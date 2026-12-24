# Shared backend — HeavenCloud VPS

Node.js 22/24 LTS, PostgreSQL aur VPS ki private disk chahiye. `.env.example` me variables hain; real `.env` kabhi share/commit na karein. `UPLOAD_DIR` absolute private path ho, web root se bahar. Backend default 127.0.0.1:3000 par sunta hai; HTTPS reverse proxy aur domain configuration zaroori hai. API aur website origins configure karne honge.

Images private hain aur admin authentication ke baad preview/download hoti hain. Crorebet max 5 MB; Parimatch forms max 4 MB. Backend code update ho gaya hai lekin live VPS install/deploy aur real PostgreSQL + HTTPS end-to-end tests pending hain. Alag backup nahi hai; disk loss se data ja sakta hai. Telegram aur backup/export/delete deferred hain.

## Latest VPS update: chat
1. Apne existing `/opt/wassi-app/backend` mein updated backend source (`src/server.js` aur naya `src/chat.js`, plus package files agar badle hon) safely upload karein. Existing environment file, PostgreSQL data aur `/var/lib/wassi/uploads` ko overwrite/delete na karein. Alag downloaded ZIP mein manual edits hon to pehle compare karein.
2. Existing service environment mein `ALLOWED_ORIGINS` comma-separated exact HTTPS origins hon: admin aur har website ka origin (path/trailing slash ke bina). Existing `DATABASE_URL`, admin configuration aur `UPLOAD_DIR` preserve karein; credentials yahan ya Git mein na likhein.
3. VPS SSH par: `cd /opt/wassi-app/backend`, `npm ci --omit=dev`, phir `sudo systemctl restart wassi` (agar service ka actual naam `wassi` hai; alag ho to apna naam use karein). `sudo systemctl status wassi --no-pager` check karein. Env file edit karne ka tarika apni existing systemd configuration par depend karta hai.
4. App start par required PostgreSQL chat tables/index `CREATE TABLE IF NOT EXISTS` se banata hai; database role ko creation permission chahiye. Messages PostgreSQL mein aur image files private `UPLOAD_DIR` mein save hoti hain. Dono ka secure backup zaroori hai.
5. Updated admin aur tino websites deploy karein; browser se test user banakar text/image dono directions, complaint copy/order, login/logout aur image access check karein. Firebase-only chat supported nahi; browser-local demo chats migrate nahi hote. Mock testing real PostgreSQL/VPS verification nahi hai.
