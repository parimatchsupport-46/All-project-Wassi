> **DRAFT:** Latest Live Chat form alag chat website par redirect karta hai aur updated VPS handoff maangta hai. Staging/security tests aur coordinated deployment se pehle use na karein.

> **Latest:** HeavenCloud VPS + private disk setup chosen. Railway/R2 instructions below are historical; live migration/deployment and full testing remain pending. See backend/README.md.

# Parimatch Project

## Zaroori details
1. Project ki files isi `parimatch/` folder mein hain. Original repository: https://github.com/parimatchsupport-46/parimatch-main-8740.git
2. `Site/` support website hai; `Blog/` landing website hai. Root ka `src/` combined website hai.
3. Site aur combined website Railway backend ke liye tayyar hain. API URL set hone tak Firebase fallback rahega.
4. Railway mode mein nayi complaints PostgreSQL mein aur attachments private Cloudflare R2 mein jayenge. Password field ko Code se replace kiya gaya hai.
5. Shared admin `8740-admin/` mein hai. Purana Parimatch admin hata diya gaya hai.
6. Live connection ke liye Railway aur R2 setup, API URL set, latest websites deploy aur test karna zaroori hai. Purana data automatically transfer nahi hota.

## Built-in chat (latest)
Deploy ki ja rahi website (`Site/` ya root combined app) ke Vercel environment mein `VITE_API_BASE_URL` apne shared VPS ka HTTPS API origin rakhein aur redeploy karein. Exact website origin backend `ALLOWED_ORIGINS` mein ho. Live Chat par pehle naam, mobile aur email, phir text/image conversation milegi. Naya chat Firebase-only mode mein nahi chalega; purane browser-local demo messages migrate nahi hote. Updated backend aur admin bhi deploy karein; real live testing pending hai.

## Complaint success and chat — local draft
Successful complaint submission shows loading then a 3-second animated, non-dismissible success dialog and opens external chat using complaint name/mobile/email. Connection failure offers chat retry without submitting the complaint twice. Returning visitors resume a project-specific saved chat on the same browser if storage/Firebase session remains available. Update the chat page first; real live end-to-end checks remain pending.
