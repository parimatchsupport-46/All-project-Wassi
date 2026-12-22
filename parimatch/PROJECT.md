> **Latest:** HeavenCloud VPS + private disk setup chosen. Railway/R2 instructions below are historical; live migration/deployment and full testing remain pending. See backend/README.md.

# Parimatch Project

## Zaroori details
1. Project ki files isi `parimatch/` folder mein hain. Original repository: https://github.com/parimatchsupport-46/parimatch-main-8740.git
2. `Site/` support website hai; `Blog/` landing website hai. Root ka `src/` combined website hai.
3. Site aur combined website Railway backend ke liye tayyar hain. API URL set hone tak Firebase fallback rahega.
4. Railway mode mein nayi complaints PostgreSQL mein aur attachments private Cloudflare R2 mein jayenge. Password field ko Code se replace kiya gaya hai.
5. Shared admin `8740-admin/` mein hai. Purana Parimatch admin hata diya gaya hai.
6. Live connection ke liye Railway aur R2 setup, API URL set, latest websites deploy aur test karna zaroori hai. Purana data automatically transfer nahi hota.
