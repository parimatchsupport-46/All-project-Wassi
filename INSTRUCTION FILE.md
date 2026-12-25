# Instruction File

Ye file project ki important details, user ki requirements aur kaam karne ke rules ke liye hai. Har naye kaam se pehle ise dekhein. User ki nayi instruction purani instruction ko badalti hai to is file ko bhi update karein.

## 1. Repository aur folder rules
1. Main repository: https://github.com/parimatchsupport-46/All-project-Wassi.git
2. Har project ka apna alag folder aur uski apni files hongi.
3. `crorebet/` Crorebet project hai. `parimatch/` Parimatch project hai.
4. Parimatch repository: https://github.com/parimatchsupport-46/parimatch-main-8740.git
5. Sabhi projects ke liye shared admin panel alag `8740-admin/` folder mein hai. Purane project-specific admin panels hata diye gaye hain.
6. Future mein aur projects add ho sakte hain. Kisi naye project ko live connected ya active bina verify kiye na batayen.

## 2. Documentation rules
1. Har project, shared admin, Firebase setup, Firestore rules aur Storage rules ki alag MD files rakhein. Firebase setup aur rules ki MD files root mein isi Instruction File ke saath rakhein.
2. MD files easy Hinglish mein, simple words aur step-by-step likhein. Extra aur unused details na rakhein.
3. Zaroori documents:
   - Crorebet: `crorebet/PROJECT.md`
   - Parimatch: `parimatch/PROJECT.md`
   - Admin: `8740-admin/ADMIN.md`
   - Railway setup: `RAILWAY_SETUP.md`
   - Firebase fallback setup: `FIREBASE_SETUP.md`
   - Firestore rules: `FIRESTORE_RULES.md`
   - Storage rules: `STORAGE_RULES.md`
4. Firebase rules change hon to `.example` rules aur unki MD files dono update karein. Repository ke rules ko live published rules na samjhein jab tak verify na ho.
5. Jab files create, update, rename ya delete hon, reply ke end mein unki list dein.
6. Root mein `ALL_PROJECTS_LATEST.zip` rakhein. Har code ya documentation change ke baad ise latest files se dobara banayein; dependencies, build output, Git history aur ZIP khud include na karein.

## 3. Shared backend aur security
1. Latest: HeavenCloud VPS shared backend, PostgreSQL aur private disk use honge; Railway/R2 plan historical hai. API URL set aur deploy hone tak Firebase fallback possible hai; purana data automatically migrate nahi hota.
2. Railway mode mein alag backend admin login hoga. Firebase fallback mein authorized UID `rAgVao9W4sPqQ7XwnaThRRsCv422` hai. Dono logins alag hain.
3. Admin access backend par enforce karna hai; Firebase fallback ke rules bhi restricted hon. Passwords, bot tokens aur private keys code ya MD files mein na rakhein.
4. Firestore/Storage rules publish karne, live data, Vercel deployment ya login test hone ka claim tabhi karein jab sach mein verify ho.
5. Private complaint details aur identity documents public na hon. Public uploads ke liye production se pehle security aur abuse protection review zaroori hai.
6. User ke kehne par Crorebet aur Parimatch ke complaint forms mein password ki jagah alag Code field rakhi gayi hai. Purane records mein sensitive password ho sakta hai.

## 4. Admin panel requirements
1. Admin React + Vite mein hai; alag pages ki alag files hon. Mobile screen ke liye app jaisa, clean, clear aur light-mode-only iOS-inspired design rakhein.
2. Colours clear aur vibrant hon; UI feeka na lage. Cards mein jahan suitable ho rounded aur jahan suitable ho thoda sharp shape rakhein. Buttons thode rounded, lekin sharp style ke hon.
3. Icons consistent aur native-size hon. Zaroorat par Coolicons use karein: https://github.com/krystonschwarze/coolicons.git. Admin logo user ka diya hua rocket icon green colour mein ho.
4. Home par project cards full-width aur ek ke neeche ek hon; project name, requests ka bada count aur new requests saaf dikhein. Project ke actual UI ke hisaab se colour rakhein. User ne real project logos diye hain; unhein sirf admin mein use karein.
5. Project status ke liye green = active, red = inactive aur orange = problem hai. Live monitoring abhi implement nahi hui, isliye real status unknown hi dikhayen.
6. Recent complaints ke saath project name dikhana hai. Har project ke form mein submit hui relevant details aur attachments uski admin Information screen mein dikhni chahiye. Future project ke fields ko alag se map aur test karein.
7. Mobile number, email aur alag Code field ke saath Copy action aur copied hone ka feedback ho. Password ko Code ke naam se treat na karein.
8. Errors action ke time side se slide hone wale popup mein dikhein. Extra aur duplicate text na ho; scrolling jitni ho sake kam ho.
9. Telegram complaints aur chats ke liye separate backend notification settings. Backup/export/delete features ke details user baad mein batayega; abhi unhein na banayen.

## 5. Crorebet requirements
1. Home options: Deposit Problem, Withdrawal Problem, Email Verification aur Live Chat.
2. Home header aur option cards white hon; Get Help buttons pehle wale yellow colour mein hon. Logo menu button ke right side ho.
3. Complaint pages ke headers white hon. Home ke footer sections complaint pages par na dikhein.
4. Live Chat ab built-in chat page hai; shared backend required hai. Purana Settings URL legacy hai.
5. Crorebet ki existing Firebase complaints `complaints` collection mein hain. Current backend upload original image bhejta hai; purane Firebase data mein thumbnails ho sakti hain.

## 6. Parimatch requirements
1. Parimatch ka code `parimatch/` mein rakhein. `Site/` support website, `Blog/` landing website aur root `src/` combined website hai.
2. Password field ki jagah Code field hai. Railway mode mein nayi complaints backend aur Cloudflare R2 par jayengi; fallback Firebase mein purani collection `parimatch_complaints` hai.
3. Old admin panel remove kar diya gaya hai; shared `8740-admin/` use hoga.
4. Live Railway use ke liye backend aur R2 setup, API URL set, websites deploy aur end-to-end test karna zaroori hai. Old data automatically migrate nahi hota.

## 7. Railway ke liye nayi requirements
1. Railway backend, PostgreSQL text data aur private Cloudflare R2 par images/PDF use honge. User ka andaza 5 GB se kam total data hai.
2. Storage monthly reset nahi hoti. Backup/export aur delete ka admin UI user ke future instructions ke baad banega. Telegram bhi future mein.
3. Abhi priority nayi project complaints aur documents ko admin mein dikhana hai. Login aur files sirf authorized admin ke liye hon. Deployment aur end-to-end test hone par hi live kahein.

## 8. HeavenCloud VPS aur complaint images — latest
1. User ne HeavenCloud India Budget 4GB monthly VPS buy kiya; Ubuntu 24.04 LTS installed, PostgreSQL 16 cluster online. api.wassi-server.online DNS VPS par resolve ho raha hai. Login credentials/OTP/SSH keys kabhi chat ya Git me store na karein.
2. Railway/R2 plan superseded: VPS private filesystem par images aur PostgreSQL me complaint details. Admin me image preview/download aur sab submitted fields chahiye. PDF/other files user ke current use case me nahi chahiye.
3. Backup/export/delete user ke future directions tak deferred hain. Backup ke bina data loss ka risk batayein. Code local update hua; production deploy aur real end-to-end test pending hai.
4. Crorebet original image bheje; 5 MB per image server limit, Parimatch existing 4 MB limit. Project isolation aur private admin access banaye rakhein.
5. VPS par Node 24, private system user wassi, PostgreSQL database/role wassi aur HTTPS backend pehle setup hua; latest code deploy aur end-to-end test pending hai. Public upload dependency file-type ko 22.4.0+ me upgrade karein; Node >=22 required.

## 9. Har file change ki reporting
Jab bhi workspace mein koi file create, update, move ya delete ho, response ke end par saari affected files ke exact paths aur action saaf list karein. Kisi connected service ya user se karwaye jaane wale changes ko workspace changes se alag batayein. Updated ZIP ko list me shamil karein.

## 10. Workflow visual guide
User ke liye `workflow/index.html` mein single-file, light-mode, responsive animated visual guide rakhein. Teen cards: Crorebet, Parimatch, aur Statkbet (abhi future placeholder), plus shared admin. Flow ki animation sirf illustration hai, live monitoring nahi. Project connection ya production testing bina verify kiye complete na batayein.

## 11. Crorebet complaint feedback
Deposit, Withdrawal aur Email Verification forms mein successful validation ke baad submit button par minimum 2 second loading spinner ho. Agar actual server response 2 second se zyada le, loading response tak chale; success sirf confirmed save par dikhe. Failure par form data bana rahe aur retry ho sake. Har complaint-page error/success popup side se iOS-style open/close ho, 3 second mein automatically close ho, closing progress line aur manual close ho; repeated errors har baar dikhni chahiye.


## StarkBet — latest requirements
- `starkbet/` Parimatch se separate project hai. User logo, favicon aur banner supplied aur add hain; banner project ki purple-orange theme ke hisaab se edit kiya gaya hai. Header mein logo ke saath sirf Support text; menu header mein sirf logo, extra brand text nahi. Logo comfortable size mein ho.
- `https://stark-bet.bet/` ka visual reference: purple header/theme, orange actions aur white/light surfaces. User ne ye colours match karne ko kaha hai; supplied logo use karein. Banner user se mila aur theme ke hisaab se edit karke add kiya gaya hai.
- Project data separate rahe. Complaint backend explicit configuration aur updated VPS/admin deployment ke baad hi work karega; real end-to-end testing abhi pending hai. Naya chat shared backend se connected hai; real VPS deployment aur testing pending hai.

- StarkBet loading screen: user ke sample ke mutabik white background, halka grey circle, 1-second purple rotating arc aur center StarkBet logo ho; purana polygon/swap animation remove hai. Reduced motion prefer karne par animation disabled ho.


## ROCKET UP admin — latest
- Shared admin ka visible naam aur installable mobile PWA naam ROCKET UP hai. Existing folder `8740-admin/` aur session key compatible rehni chahiye.
- Android Chrome aur iPhone/iPad Safari se home screen installation support ho; HTTPS deployment required. Admin private complaint data aur attachments service worker mein cache na hon. Offline mein sirf connection message ho. Live deployment aur real-device install verification pending hai.


## StarkBet options and identity form — latest
- StarkBet home options sirf Deposit Problem, Withdrawal Problem, Identity Verification aur Live Chat hain. KYC Problem, Unlock Withdrawal, Bonus Problem aur Bank Statement Problem home se remove hain.
- Options ke liye Coolicons repo ke scalable inline SVG icons use karein. Identity Verification form screenshot reference: user name, email, mobile, separate Code (password nahi), Aadhaar front aur back images. Form appearance existing StarkBet theme mein rahe. User se bina specify kiye extra limit ya functionality claim na karein.

- StarkBet loader ka circle aur beech ka logo pichhle size se 25% chhota rakhein; banner ko theme ke hisaab se edit karke laga diya hai.


## Crorebet React + Vite — latest
- Crorebet ko React + Vite multi-page build mein convert karein, lekin UI aur current behaviour bilkul preserve rahe. React parsed templates `crorebet/src/templates/` mein hain; current DOM-based interaction handlers `src/behaviors/` mein preserved hain. Ye fully declarative React rewrite nahi hai.
- Active CSS aur data/backend config `crorebet/public/static/` mein hain; original root folders aur `legacy-source/` reference ke liye preserve hain. Backend URL ka active file `crorebet/public/static/js/backend-config.js` hai. Live deployment aur real backend testing verify kiye bina complete na kahen.

## Latest: shared chat aur dashboard
- Admin home sab requests newest-first dikhaye; new requests top par aayen. Code copy feedback, Chat Manager, teen projects se project-name ke saath text/image chat. Chat se pehle naam, mobile aur email; OTP/password na maangein.
- Naya chat shared backend/PostgreSQL/private image disk maangta hai, Firebase-only mode mein nahi chalega. Purane browser-local demo messages migrate nahi hote.
- Backend admin login logout tak persistent; shared device/XSS risk aur old 8-hour sessions ke expiry ka dhyan rakhein. Chat message area scrollable rahe; outer page scroll aur viewport zoom disable request browser accessibility ke subject hai.
- Latest deploy aur real PostgreSQL/VPS test pending; mock test ko live test na batayein. Purane separately downloaded ZIP ki manual edits workspace mein missing ho sakti hain: overwrite se pehle compare karein.

## Latest: admin image, chat data aur Telegram
- Backend images authenticated loading ke baad current admin browser tab memory mein reuse hongi; logout/reload par clear, first load speed network par depend karti hai. Images private rakhein. Download button image ke saath rakhein.
- Chat Manager mein Chat user aur Chat-user data views: name, mobile, email, project. New chat/user message par green unread dot, chat open karne par mark read; agla user message phir green. Existing old threads migration par unread nahi honge.
- Crorebet legacy live chat link ka settings form hata diya gaya hai. Telegram complaints aur chats ke liye alag bot token/chat ID server par save hon, UI se test available. Bot token private backend database mein plaintext rahta hai; restricted access aur secure backups zaroori. Telegram alerts best-effort hain, delivery queue/retry guarantee nahi.
- Real VPS aur real Telegram test pending; credentials kabhi chat, Git ya ZIP mein nahi.

## Latest: admin project logos
User ne Parimatch, StarkBet aur Crorebet ke logos diye hain. Ye assets sirf `8740-admin/` mein use karne hain; project websites ke existing logos change nahi karne. Admin dashboard, projects, request aur chat list mein project identity ke liye use karein.

## Latest requested flow — draft, not deployed
- Three projects collect name, mobile, email then hand off to separate chat page `https://chat-with-help-center.vercel.app/`; source project shown in separate chat manager. ROCKET UP chat navigation removed; do not delete historical backend chat data.
- User chose preserve old Firebase chats for admin; visitors start new owner-protected chats. Draft client/rules are in sibling `CHAT-main-project/`; admin UID hcYOdjoPAMPTjx87xP5sVY50ZuQ2. Never publish rules without security and end-to-end testing. Old rules allowed any signed-in user to read/write chats/settings; previously exposed Telegram token must be revoked.
- VPS backend draft uses 10-minute one-use handoff; ALLOWED_ORIGINS must include exact chat app origin. User details not in URL. Frontend and backend changes are coupled; do not deploy only one part.
- Current tests include local builds, mocked transfer and selected Firebase rules emulator cross-user/legacy/text/image checks. Real Firebase/VPS end-to-end, security review and Telegram remain unverified. Chat manager Telegram draft sends user alerts only while manager is open; this is not equivalent to always-on delivery. VPS auto-update remains pending.

## Latest external chat alerts
- Chat page se verified Firestore-owned new chat/user message alert VPS ko jaata hai; Rocket UP Settings ke separate Chat alerts token/chat ID se generic Telegram message. VPS mein accepted events deduplicate hote hain aur pending events retry hote hain, manager khula rakhna zaroori nahi. Initial device-to-VPS delivery aur Telegram outages ke karan guaranteed delivery claim na karein.
- User ne exposed old token revoke kiya; naye credentials user manually private settings mein bharega. Firebase browser app ko Telegram token na dein. Old manager's client-side Telegram settings replaced with instructions.
- Local builds, emulator rule/adapter aur mocked handoff/alerts tests pass; live Firebase, production VPS deployment, Telegram delivery and auto-deploy abhi verify/complete nahi.

## Latest live deployment checks
- Public VPS handoff create/claim/replay test pass; `chat-with-help-center.vercel.app` aur separate chat manager par expected new code markers mile. In checks se full live end-to-end verified nahi hota.
- `parimatch-game-live.vercel.app` ka public API origin aur CORS present hai. `starkbet-game.vercel.app` Vite build mein API URL missing hai; production `VITE_API_BASE_URL` set karke redeploy required. `crore-bet-game.vercel.app` ki static backend config blank live thi; local `crorebet/public/static/js/backend-config.js` VPS origin ke saath update ki hai, GitHub upload/redeploy required.
- VPS CORS mein exact StarkBet aur Crorebet live origins abhi add karne hain. Firestore final rules publish hone ki user confirmation aur actual Telegram/three-site tests pending. Kisi secret ko docs/Git mein na likhein.

## Latest: complaint delete and recovery — local draft
- User reports real external chat flow working. Complaint lifecycle requested separately: active → Deleted Store → Data Backup → permanent delete; restore Deleted Store → active and Data Backup → Deleted Store. This replaces previous deletion deferral. Data export is a later user request, not implemented yet.
- Shared VPS/PostgreSQL complaints only. DB `storage_stage` defaults to active; old rows remain active. Default admin list and dashboard exclude the two stored stages. Lifecycle API is admin authenticated and checks current stage. Permanent deletion removes the complaint's UUID upload directory and DB row; failure is reported, may have partially removed attachments, and must be retried if the row remains. Confirm before permanent deletion.
- Data Backup is an in-app holding area on the same VPS, not an independent backup; it does not free space. Separate PostgreSQL dumps, VPS snapshots/backups, Telegram, copies downloaded by users, cached copies, database WAL/physical media cannot be automatically erased by this feature. Never promise secure erasure. User must manage backups separately and only after ensuring no required data is lost.
- Local backend unit/mock tests and mobile UI mock test passed; real PostgreSQL/live deployment remains unverified. Deploy backend and admin together, do not run destructive tests on real customer complaints; take and protect independently restorable backups first. Check user manually edited GitHub/live files before replacing. Backend migration requires schema CREATE/ALTER permissions. Firebase-only historic records are not covered by lifecycle; do not delete or imply migration.

## P2 — user correction
- User ke correction ke mutabik **P2** ka matlab har feature ke end mein clear update summary dena hai: frontend ROCKET UP admin aur teen project websites, separate chat project user/admin, aur VPS backend mein se kaunse update honge aur kaunse nahi.
- Complaint delete / Deleted Store / Data Backup / restore / permanent deletion ka local draft alag hai; ise P2 mat kahen. Live deploy pending hai; user ki clear approval ke bina deploy nahi karna. Data export alag future request hai.

## Latest: complaint success → project chat and browser resume (local draft)
- Three sites: successfully saved complaint ke baad minimum loading, 3-second animated success popup with countdown and no close button, then existing one-use secure handoff using complaint name/mobile/email. On chat connection failure complaint already saved; retry chat only, no resubmit. Crorebet uses its existing 2-second minimum loading. Handoff has no sensitive details in URL.
- Returning chat visitors: separate chat per project; user-approved policy keeps the existing project chat/profile even when a later complaint has different details. Website holds only a per-project visit marker; external chat stores project-scoped profile and chat state in localStorage with existing Firebase anonymous authentication. Same browser/profile and non-cleared storage required; shared devices expose the conversation and profile to subsequent users. Browser storage/session loss, Firebase auth reset, network/security errors or legacy previously closed session may prevent resuming. No guarantee of cross-device restoration. Old same-tab v2 session is migrated only when project matches; never match by phone or expose legacy records.
- Local test: all 5 website builds and external chat build passed; three complaint forms mocked submit/handoff checked, failure retry does not resubmit, project resume and separation mocked browser + unit tests. Real Firebase/live full end-to-end and security review pending. Deploy external chat page first, test fresh and existing sessions, then three sites; do not deploy website flow against old chat page (which ignores project resume). Chat manager and VPS source unchanged for this feature. One-time handoff and project-label client-assertion caveats remain. Updated ZIPs are local drafts, not live.
