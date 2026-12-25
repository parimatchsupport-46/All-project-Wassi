# External chat — local code ready, live testing pending

Teen project forms → 10-minute one-use VPS handoff → separate chat page and Chat Manager. Purane Firebase chats admin-only preserve; visitors naya chat start karte hain.

- Local builds, Firestore emulator isolation/legacy/text/image, mocked redirect aur Telegram queue/dedup tests pass. Real Firebase, VPS end-to-end aur real Telegram test abhi pending.
- User ne purana exposed Telegram token revoke kar diya. Naya token aur chat ID ROCKET UP → Settings → Chat alerts mein manually save honge; complaints alag setting mein.
- VPS accepted chat events ko manager band hone par bhi retry karega, lekin visitor ke device se pehle event VPS tak pahunchna zaroori hai; delivery guaranteed nahi. Alerts mein message/contact details nahi.
- Chat label client-provided hai, identity ya verified source ka proof nahi. URL mein personal details nahi, sirf one-use token.
- Separate chat source `CHAT-main-project/` aur `CHAT_PROJECT_DRAFT.zip` mein hai. Before live: current Firebase privacy risk, backup/maintenance plan, strict rules security review, backend update, exact chat CORS origin, and coordinated client deployments. VPS auto-deploy abhi pending.

## Live check
VPS handoff/CORS for chat target aur chat page/manager source markers live par check hue. StarkBet/Crorebet website origins VPS CORS mein missing hain; StarkBet production Vite API env missing aur Crorebet ki live static config blank thi. Crorebet local config fixed, deployment pending. User se final Firestore rules published confirmation, complete real-user flow aur Telegram test abhi pending.

## Complaint success and returning chat — new local draft
All three live website source trees and external chat page updated locally for complaint success countdown/handoff and project-scoped browser persistence. Project separation and existing same-project identity preserved. Builds and mocked browser tests passed; live Firebase/auth persistence, failure cases and deployment not yet tested. User reports previous external chat deployment working, but this new behavior is not deployed. Update chat page before websites; admin/chat-manager/VPS code unchanged for this feature.
