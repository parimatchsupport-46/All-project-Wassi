> **Latest:** HeavenCloud VPS + private disk setup chosen. Railway/R2 instructions below are historical; live migration/deployment and full testing remain pending. See backend/README.md.

# ROCKET UP Admin Panel

## Zaroori details
1. Ye shared mobile admin panel React + Vite mein bana hai. Pages `src/pages/` mein hain.
2. Railway mode mein backend admin email/password se login hota hai. Firebase fallback login alag hai.
3. Railway mode mein Crorebet aur Parimatch ki complaints shared backend se aati hain. StarkBet support source mein add hai; live deployment aur testing pending hai.
4. Chat Manager teen projects ke messages aur images ke liye hai. Settings wala purana external chat link legacy hai. Telegram notifications abhi connected nahi hain.
5. Status dots ke liye live monitoring abhi nahi bani; project status unknown dikh sakta hai.

## Local run
1. Terminal mein `8740-admin/` folder kholen.
2. `npm install` chalayen.
3. `npm run dev` chalayen.

Railway aur purane Firebase setup ki alag MD files repository ke root folder mein hain.

## Mobile par install (PWA)
1. Updated admin Vercel par deploy hone ke baad HTTPS admin link mobile Chrome mein kholen.
2. Chrome ke three-dot menu mein **Install app** ya **Add to Home screen** chunein; prompt device/browser ke hisaab se alag ho sakta hai.
3. iPhone/iPad par Safari mein Share → Add to Home Screen chunein.
4. Install ke baad bhi admin login aur internet zaroori hai. Offline mode mein complaint data ya files cache nahi hoti; sirf offline message dikhta hai.
5. Yeh local code change hai: deployment aur real device installation abhi verify nahi hui.

## Latest chat aur deployment
1. Vercel admin project mein `VITE_API_BASE_URL` ko shared VPS HTTPS API origin rakhein, phir updated `8740-admin/` deploy karein. Backend aur website origins ko backend `ALLOWED_ORIGINS` mein add karein.
2. Home par saari requests newest-first; Code ke paas Copy; Chat Manager mein project/user select karke message ya image bhejein.
3. Backend login apne logout tak browser mein rahega. Sirf apne trusted device par use karein aur shared device par logout karein; browser storage ka token chori hone ka risk hai. Purane 8-hour sessions expire ho sakte hain, tab dobara login karein.
4. Firebase-only mode mein naya Chat Manager kaam nahi karega. Purane browser-local chats import nahi hote. Live VPS par deployment aur full testing pending hai.
