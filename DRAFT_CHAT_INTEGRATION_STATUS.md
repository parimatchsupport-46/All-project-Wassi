# DRAFT — Live par deploy na karein

Naya flow: project form → VPS one-use handoff → alag chat website → alag Chat Manager, project naam ke saath. Purani Firebase chats admin ke liye preserve; naye visitor naye owner-protected chats.

- Ye source abhi development mein hai; Local Firebase rules emulator mein cross-user denial, legacy admin access aur text/image adapter tests pass hue; real end-to-end, security review aur live Telegram test pending hain.
- External chat source alag `CHAT-main-project/` workspace aur ZIP mein hai. Dono codebases aur rules coordinated change maangte hain.
- CORS mein exact external chat origin add karna hoga. Existing environment/DB/uploads preserve karein; VPS auto-deploy abhi set nahi.
- Chat manager ki Telegram message notification filhaal sirf manager khula aur connected hone par kaam karne ke liye badli gayi hai; always-on notification abhi complete nahi.
- Project naam client se aata hai: admin display ke liye hai, independently verified proof nahi.
- Public URL mein name/mobile/email nahi; sirf short-lived one-use token. Draft logs/retention/security review pending.
- Pichhle open Firestore rules aur Telegram token exposure ke risk ke kaaran token revoke karein; naye rule bina poori testing publish na karein.
