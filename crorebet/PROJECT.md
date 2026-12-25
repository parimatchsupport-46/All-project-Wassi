> **Latest:** Local `public/static/js/backend-config.js` ab VPS public API origin par set hai. GitHub par ye file upload aur Crorebet redeploy hone ke baad hi live hoga. Credentials is file mein kabhi na likhein.

> **DRAFT:** Latest Live Chat form alag chat website par redirect karta hai aur updated VPS handoff maangta hai. Staging/security tests aur coordinated deployment se pehle use na karein.

# Crorebet — React + Vite

Crorebet ke 6 pages React se render hote hain aur Vite multi-page build use karte hain. UI ko purane version jaisa rakhne ke liye original HTML markup ko React elements mein parse kiya gaya hai. Menu, FAQ, complaint validation, feedback aur submit ke existing DOM-based handlers aur data layer preserve kiye gaye hain; ye abhi poori tarah React state/components mein rewrite nahi hue.

## Tablet / Termux par local run
1. `cd crorebet`
2. `npm ci`
3. `npm run dev`
4. Local Vite address kholen. Production build ke liye `npm run build` aur build check ke liye `npm run preview`.

## Files samjhein
- `src/templates/` — 6 pages ka visible markup.
- `src/behaviors/` — pages ke existing interaction handlers.
- `src/main.jsx` — React rendering aur page selection.
- `public/static/css/` — live Vite pages ki CSS.
- `public/static/js/` — active Firebase, backend, storage aur feedback scripts. Home Live Chat handler `src/behaviors/index.js` mein hai; static `live-chat.js` purani copy hai.
- `public/banner/`, `public/icons/`, `public/logo/`, `public/favicon/` — active Vite assets.
- `legacy-source/` aur purane root asset folders — purane source ka reference/backup; Vite pages ki active copy `public/` mein hai. In duplicates ko edit karne se Vite version automatically update nahi hota.

## Backend aur deployment
1. VPS backend ke HTTPS address ko production se pehle `public/static/js/backend-config.js` mein set karein; is file mein sirf public API origin hona chahiye, credentials nahi. Blank hone par existing Firebase fallback use hota hai; bina connected service ke successful submit claim nahi hota.
2. Vercel mein Root Directory `crorebet`, framework Vite aur build output `dist` rakhein. Saare existing `.html` URLs bhi build hote hain.
3. Shared ROCKET UP admin aur backend alag hain. Local mock tests real VPS deployment ya real complaint storage ka proof nahi hain. Real submission, original image, private admin preview/download aur Live Chat ko deployment ke baad test karein.
4. Forms ki feedback: minimum 2-second loading, server confirm hone par hi success, aur error par form data preserve hota hai.
5. Code field account password nahi hai. Purane records ke legacy passwords ko Code na samjhein.

## Built-in chat (latest)
`public/static/js/backend-config.js` mein `window.RAILWAY_API_BASE_URL` ko apne VPS ka HTTPS origin rakhein (naam historical hai), aur updated project deploy karein. Example: `window.RAILWAY_API_BASE_URL = 'https://api.example.com';` Apna actual URL use karein. CORS mein website origin add karein. `chat.html` par naam, mobile, email ke baad text/image chat hai; Firebase-only mode mein chat nahi chalega. Old local demo chats migrate nahi hote. Real live test pending hai.

## Complaint success and chat — local draft
Successful complaint submission uses a 2-second minimum loading indicator and an animated 3-second success dialog before handoff to external chat using name/mobile/email. Connection failure offers chat retry without submitting the complaint twice. Returning chats require browser storage and the separately updated chat page. Live deployment and real end-to-end checks are pending.
