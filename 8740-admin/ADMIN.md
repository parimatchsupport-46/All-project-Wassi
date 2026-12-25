> **DRAFT:** Latest code mein ROCKET UP ka Chat tab remove hai; nayi conversations alag chat manager mein hongi. External chat integration abhi live verified nahi hai.

> **Latest:** HeavenCloud VPS + private disk setup chosen. Railway/R2 instructions below are historical; live migration/deployment and full testing remain pending. See backend/README.md.

# ROCKET UP Admin Panel

## Zaroori details
1. Ye shared mobile admin panel React + Vite mein bana hai. Pages `src/pages/` mein hain.
2. Railway mode mein backend admin email/password se login hota hai. Firebase fallback login alag hai.
3. Railway mode mein Crorebet aur Parimatch ki complaints shared backend se aati hain. StarkBet support source mein add hai; live deployment aur testing pending hai.
4. Chats ab alag Chat Manager mein handle hongi; ROCKET UP ka Chat tab hata diya hai. Telegram ke separate complaint/chat channels Settings mein configure kar sakte hain.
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
2. Home par saari requests newest-first; Code ke paas Copy. User chats alag Chat Manager mein project aur contact details ke saath milengi.
3. Backend login apne logout tak browser mein rahega. Sirf apne trusted device par use karein aur shared device par logout karein; browser storage ka token chori hone ka risk hai. Purane 8-hour sessions expire ho sakte hain, tab dobara login karein.
4. External chat Firebase aur VPS handoff dono maangta hai. Purane browser-local chats import nahi hote. Live VPS par deployment aur full testing pending hai.

## Telegram notifications (backend required)
1. Telegram BotFather se bot banayein aur apna token sirf trusted admin ke Settings form mein bharein. Complaint aur Chat alerts ke forms alag hain; alag bots ya ek bot ke saath alag numeric chat IDs use kar sakte hain. Token kisi ko share na karein.
2. Apne complaint aur chat channels/groups mein respective bot add karke messages post karne ki permission dein. Channel ka numeric chat ID (private channel mein aam taur par `-100...`) use karein; ID nikalne ke liye trusted Telegram tool ya Telegram Bot API `getUpdates` ka upyog kar sakte hain. Bot API URL mein token sensitive hota hai: URL ya output kabhi share na karein.
3. Admin Settings mein dono forms save karein, phir har form ka **Send test** dabayein aur respective channel check karein. Nayi complaint aur naya chat/user message par short alert jayega; private message text, image, name, mobile aur email notification mein nahi bheje jaate.
4. Telegram server-side best effort hai; failure par complaint/chat save hota rahega. External chat alert VPS tak aane ke baad retry queue use karta hai; complaint alerts ke liye guaranteed retry nahi hai. Live VPS par updated backend/admin deploy aur actual Telegram test zaroori hai. Firebase-only mode mein available nahi.
5. Bot token backend ke private PostgreSQL database mein plain text save hota hai aur browser ko wapas nahi dikhaya jata. VPS/database access restrict aur backups secure rakhein; token compromise ho to BotFather se revoke/change karein.

## Images
Authenticated image first time network se load hoti hai. Usi open admin tab mein wapas dekhne ya download karne par cached image reuse hoti hai; reload, tab close ya logout par security ke liye memory clear hoti hai. First load ki speed connection/image size par depend karti hai; instant load guarantee nahi hai.

## Project logos
User ke diye hue Parimatch, StarkBet aur Crorebet logos sirf admin panel mein dashboard, projects, request rows aur Chat Manager mein use hote hain. Source files `src/assets/project-logos/` mein hain; websites ke logos change nahi kiye gaye.

## Complaint Delete / Restore (local draft)
Shared backend mode mein Complaints → request → **Delete request** se entry Deleted Store mein jaati hai. Complaints page par **Deleted Store** aur **Data Backup** links hain. Deleted Store request kholkar **Restore request** (Complaints mein wapas) ya **Move to Data Backup** karein. Data Backup mein **Restore to Deleted Store** ya confirmation ke baad **Delete permanently** kar sakte hain.

Permanent deletion backend ki complaint aur us complaint ki uploaded files remove karne ki koshish karta hai. Error par screen refresh karke request dikhe to dobara try karein; kuch files pehle hi remove ho sakti hain. Separate VPS backups, DB dump, snapshots, Telegram aur downloaded copies automatically delete nahi hote. Data Backup isi VPS ka holding area hai, independent backup nahi aur space free nahi karta. Firebase-only legacy complaints is feature se move/delete nahi hoti. Real data par use se pehle independently tested backup, backend migration aur admin deployment zaroori hain. Export abhi available nahi hai.
