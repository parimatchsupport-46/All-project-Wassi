> **Latest:** HeavenCloud VPS + private disk setup chosen. Railway/R2 instructions below are historical; live migration/deployment and full testing remain pending. See backend/README.md.

# Crorebet Project

## Zaroori details
1. Project ki files isi `crorebet/` folder mein hain.
2. Railway backend ke liye code tayyar hai. API URL set hone tak website purana shared Firebase project use karti hai.
3. Railway mode mein nayi complaints backend ke PostgreSQL mein jayengi. Firebase fallback mein collection `complaints` hai. Shared admin `8740-admin/` mein hai.
4. Live Chat link admin panel ki Settings se set hota hai. Railway mode ke liye backend aur admin access setup hona zaroori hai.
5. Payment image ki thumbnail save hoti hai, original file nahi.

Complaint forms mein password ki jagah Code field rakhi gayi hai. Purane records mein sensitive password ho sakta hai.
