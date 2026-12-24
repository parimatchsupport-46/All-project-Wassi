> **Latest:** HeavenCloud VPS + private disk setup chosen. Railway/R2 instructions below are historical; live migration/deployment and full testing remain pending. See backend/README.md.

# Railway Backend Setup

## 1. Abhi kya bana hai
1. Shared backend code `backend/` mein hai. Isse Crorebet aur Parimatch ki nayi complaints admin mein dikhane ka setup hai.
2. Complaint text PostgreSQL mein aur image/PDF Cloudflare R2 ke private bucket mein save hoga.
3. Admin ko alag backend login use karna hoga. Purana Firebase login automatically transfer nahi hota.
4. Telegram, admin se backup/export aur delete features abhi nahi banaye gaye hain.

## 2. Railway setup
1. Railway mein project banayein. `backend/` ko service ka root folder set karein.
2. Usi Railway project mein PostgreSQL service add karein. Backend variable `DATABASE_URL` ko us database ke private connection URL se connect karein.
3. Backend service mein `ADMIN_EMAIL` aur `ADMIN_PASSWORD_HASH` variables set karein. Hash banane ke liye private terminal mein `backend/` se `npm install` aur `npm run hash-password` chalayen. Terminal input dikh sakta hai; kisi ke saath password ya hash share na karein.
4. `ALLOWED_ORIGINS` mein admin aur dono websites ke exact HTTPS origins comma se alag karke rakhein. Example ke liye domain ke end mein `/` na lagayen.
5. Cloudflare R2 ka **private bucket** banayein. Railway ke backend variables mein `R2_ENDPOINT`, `R2_BUCKET`, `R2_ACCESS_KEY_ID` aur `R2_SECRET_ACCESS_KEY` set karein. Credentials kabhi frontend, Git ya chat mein na rakhein.
6. Backend deploy karein aur uska HTTPS domain generate karein. Service `/api/health` par test ki ja sakti hai.

## 3. Websites connect karein
1. `8740-admin/`, `parimatch/` aur `parimatch/Site/` ke Vite deployments mein `VITE_API_BASE_URL` ko Railway backend ke HTTPS origin par set karke redeploy karein. Sirf wahi Parimatch deployment deploy karein jo use ho rahi hai.
2. Crorebet ki `crorebet/js/backend-config.js` file mein `RAILWAY_API_BASE_URL` ko backend ke HTTPS origin par set karein aur Crorebet redeploy karein.
3. Admin mein naye backend email/password se login karein. Dono websites se nayi test complaints bhejkar text aur file download check karein.
4. Jab tak API URL set nahi hota, website aur admin ka purana Firebase path bana rahega. Purana data apne aap Railway mein migrate nahi hota.

## 4. Zaroori security aur kharcha
- R2 bucket private rakhein. Identity files ke liye access control, production security review, abuse protection aur safe retention zaroori hain.
- API ek file ki size 4 MB aur complaint mein maximum 5 files rakhta hai. Allowed types: JPEG, PNG, GIF, WebP aur PDF.
- Crorebet abhi image ki resized copy bhejta hai; Parimatch selected file bhejta hai.
- Admin session browser ke session storage mein rakha jata hai; device aur website ko XSS se protect karna zaroori hai. Production se pehle security review aur HTTPS zaroori hai.
- Railway compute/database aur R2 ka cost usage ke hisaab se ho sakta hai. Storage monthly reset nahi hoti; data delete hone tak space use hota rahega.
- User ke future export feature se alag, real data use karne se pehle independent backup aur restore plan rakhna zaroori hai.
- Backend, Railway service, R2 bucket aur live data flow abhi deploy ya verify nahi hue hain.
