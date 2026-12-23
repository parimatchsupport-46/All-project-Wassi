# StarkBet Project

Parimatch layout se banaya gaya alag project. Logo, favicon aur banner user ne diye hain; banner purple-orange theme mein edit kiya gaya hai. Reference `https://stark-bet.bet/` ke purple header, orange actions aur light surfaces se theme match kiya hai.

## Important
1. `Site/` support site aur root combined site hain; har project ka alag data hai.
2. Complaint submit ke liye `VITE_API_BASE_URL` aur updated shared backend/admin deployment zaroori hai. Bina backend configure kiye submission error dikhega, fake success nahi.
3. Backend aur admin changes live deploy/test nahi hue. Live chat source se copied local demo hai, real agent connection nahi.
4. `npm install` aur `npm run dev -- --host 0.0.0.0` se local preview chala sakte hain.

5. Loading screen white background, grey circle, purple rotating arc aur white background par readable StarkBet logo use karti hai.

6. Home options: Deposit, Withdrawal, Identity Verification aur Live Chat. Icons Coolicons inline SVG hain (MIT license `COOLICONS-LICENSE.txt`). Identity form mein Code aur Aadhaar front/back images hain; backend configuration aur live test pending hain.
