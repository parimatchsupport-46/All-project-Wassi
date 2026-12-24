# Firebase Storage Rules

## Rules lagane ke steps
1. Firebase Console mein project `all-project-19-18994` kholen.
2. **Storage → Rules** kholen.
3. Neeche diye rules ko existing rules ke saath review aur test karein. Agar doosre apps hain to unke rules bina samjhe na hatayen.
4. Rules publish karein aur website aur admin dono test karein.

**Note:** Ye repository ke latest rules hain. Firebase Console mein inke publish hone ki confirmation nahi hai.

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /parimatch-attachments/{submissionId}/{fileId} {
      function isAdmin() {
        return request.auth != null && request.auth.uid == 'rAgVao9W4sPqQ7XwnaThRRsCv422';
      }
      // Public creates only; documents are never public-readable or overwritable.
      allow create: if submissionId.matches('[0-9a-f-]{36}')
        && fileId.matches('[0-9a-f-]{36}')
        && request.resource.size > 0 && request.resource.size <= 4 * 1024 * 1024
        && request.resource.contentType.matches('image/(jpeg|png|webp|gif)|application/pdf');
      allow read: if isAdmin();
      allow update, delete: if false;
    }
  }
}
```
