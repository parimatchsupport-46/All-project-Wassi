> **DRAFT:** Latest Live Chat form alag chat website par redirect karta hai aur updated VPS handoff maangta hai. Staging/security tests aur coordinated deployment se pehle use na karein.

# StarkBet Project

Parimatch layout se banaya gaya alag project. Logo, favicon aur banner user ne diye hain; banner purple-orange theme mein edit kiya gaya hai. Reference `https://stark-bet.bet/` ke purple header, orange actions aur light surfaces se theme match kiya hai.

## Important
1. `Site/` support site aur root combined site hain; har project ka alag data hai.
2. Complaint submit ke liye `VITE_API_BASE_URL` aur updated shared backend/admin deployment zaroori hai. Bina backend configure kiye submission error dikhega, fake success nahi.
3. Backend aur admin changes live deploy/test nahi hue. Live chat source se copied local demo hai, real agent connection nahi.
4. `npm install` aur `npm run dev -- --host 0.0.0.0` se local preview chala sakte hain.

5. Loading screen white background, grey circle, purple rotating arc aur white background par readable StarkBet logo use karti hai.

6. Home options: Deposit, Withdrawal, Identity Verification aur Live Chat. Icons Coolicons inline SVG hain (MIT license `COOLICONS-LICENSE.txt`). Identity form mein Code aur Aadhaar front/back images hain; backend configuration aur live test pending hain.

## Built-in chat (latest)
Deploy ki ja rahi website (`Site/` ya root combined app) ke Vercel environment mein `VITE_API_BASE_URL` apne shared VPS ka HTTPS API origin rakhein aur redeploy karein. Exact website origin backend `ALLOWED_ORIGINS` mein ho. Live Chat par pehle naam, mobile aur email, phir text/image conversation milegi. Naya chat Firebase-only mode mein nahi chalega; purane browser-local demo messages migrate nahi hote. Updated backend aur admin bhi deploy karein; real live testing pending hai.

## Complaint success and chat — local draft
Successful complaint submission shows loading then a 3-second animated, non-dismissible success dialog and opens external chat using complaint name/mobile/email. Connection failure offers chat retry without submitting the complaint twice. Returning visitors resume a project-specific saved chat on the same browser if storage/Firebase session remains available. Update the chat page first; real live end-to-end checks remain pending.
