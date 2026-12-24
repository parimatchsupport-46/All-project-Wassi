# Firebase Setup (purana fallback)

User ne ab Railway backend choose kiya hai. Jab tak Railway API set aur deploy nahi hoti, ye Firebase fallback details kaam aati hain.

## 1. Shared Firebase project
- Project ID: `all-project-19-18994`
- Crorebet, Parimatch aur shared admin isi project ka config use karte hain.
- Firebase config login password nahi hai.

## 2. Admin login
1. Firebase Console → **Authentication** kholen.
2. **Email/Password** sign-in enable karein.
3. Admin user ki UID `rAgVao9W4sPqQ7XwnaThRRsCv422` honi chahiye.
4. Admin website ka domain **Authentication → Settings → Authorized domains** mein add karein.
5. Login ke liye us user ka Firebase email aur password use karein. Password code ya chat mein na rakhein.

## 3. Database aur Storage
1. Firebase Console mein **Cloud Firestore** aur **Storage** enable karein.
2. `FIRESTORE_RULES.md` ke rules review, test aur Firestore Rules mein publish karein.
3. `STORAGE_RULES.md` ke rules review, test aur Storage Rules mein publish karein.
4. Latest admin aur project websites deploy karke test complaint bhejein. Storage download ke liye admin domain ki bucket CORS setting bhi zaroori ho sakti hai.

## 4. Yaad rakhein
- Rules repository mein hain; Firebase Console mein publish hone ki confirmation nahi hai.
- Purane Firebase project ya browser ka data automatically transfer nahi hota.
- Public submissions aur document uploads ke liye production se pehle App Check, abuse protection aur security review zaroori hain.
- Crorebet ka form ab Code maangta hai. Purane records mein sensitive password ho sakta hai; unhein securely review karein.
- Telegram notifications ke liye secure backend abhi nahi bana hai.
