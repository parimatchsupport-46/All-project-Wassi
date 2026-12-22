# Firebase Firestore Rules

## Rules lagane ke steps
1. Firebase Console mein project `all-project-19-18994` kholen.
2. **Firestore Database → Rules** kholen.
3. Neeche diye rules ko existing rules ke saath review aur test karein. Agar doosre apps hain to unke rules bina samjhe na hatayen.
4. Rules publish karein aur website aur admin dono test karein.

**Note:** Ye repository ke latest rules hain. Firebase Console mein inke publish hone ki confirmation nahi hai.

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function isAdmin() {
      return request.auth != null && request.auth.uid == 'rAgVao9W4sPqQ7XwnaThRRsCv422';
    }
    function validParimatchFile(f) {
      return f is map && f.keys().hasOnly(['name','path','contentType','size'])
        && f.keys().hasAll(['name','path','contentType','size'])
        && f.name is string && f.name.size() <= 255
        && f.path is string && f.path.matches('parimatch-attachments/[0-9a-f-]{36}/[0-9a-f-]{36}')
        && f.contentType in ['image/jpeg','image/png','image/webp','image/gif','application/pdf']
        && f.size is int && f.size > 0 && f.size <= 4194304;
    }
    function validParimatchFiles(f) {
      return f is map && f.keys().hasOnly(['paymentImage','issueImage','aadharFront','aadharBack','bankStatement'])
        && (!('paymentImage' in f) || validParimatchFile(f.paymentImage))
        && (!('issueImage' in f) || validParimatchFile(f.issueImage))
        && (!('aadharFront' in f) || validParimatchFile(f.aadharFront))
        && (!('aadharBack' in f) || validParimatchFile(f.aadharBack))
        && (!('bankStatement' in f) || validParimatchFile(f.bankStatement));
    }
    function validParimatchDetails(d) {
      return d is map && d.keys().hasOnly(['userName','mobile','code','email','depositAmount','withdrawalAmount','message'])
        && d.keys().hasAll(['userName','mobile','code','email'])
        && d.userName is string && d.userName.size() <= 200
        && d.mobile is string && d.mobile.size() <= 40
        && d.code is string && d.code.size() <= 200
        && d.email is string && d.email.size() <= 254
        && (!('depositAmount' in d) || (d.depositAmount is string && d.depositAmount.size() <= 40))
        && (!('withdrawalAmount' in d) || (d.withdrawalAmount is string && d.withdrawalAmount.size() <= 40))
        && (!('message' in d) || (d.message is string && d.message.size() <= 4000));
    }
    match /parimatch_complaints/{complaintId} {
      allow create: if request.resource.data.keys().hasOnly(['ref','type','title','details','files','createdAt','createdAtServer','status'])
        && request.resource.data.keys().hasAll(['ref','type','title','details','files','createdAt','createdAtServer','status'])
        && request.resource.data.ref is string && request.resource.data.ref.size() <= 80
        && request.resource.data.title is string && request.resource.data.title.size() <= 200
        && request.resource.data.type in ['Bank Statement','Bonus','Deposit','KYC','Live Chat','Withdrawal Unlock','Withdrawal']
        && validParimatchDetails(request.resource.data.details)
        && validParimatchFiles(request.resource.data.files)
        && request.resource.data.createdAt is string && request.resource.data.createdAt.size() <= 40
        && request.resource.data.createdAtServer == request.time
        && request.resource.data.status == 'new';
      allow read: if isAdmin();
      allow update: if isAdmin()
        && request.resource.data.diff(resource.data).affectedKeys().hasOnly(['status'])
        && request.resource.data.status in ['new','in-progress','resolved'];
      allow delete: if false;
    }
    match /complaints/{complaintId} {
      // Public form can only create a bounded, new Crorebet complaint. Deploy App Check
      // and server-side abuse prevention as well; rules alone do not prevent spam.
      allow create: if request.resource.data.keys().hasOnly([
          'ref','type','userName','mobile','email','code','amount','problem',
          'problemValue','verifyEmail','imageName','imageThumb','createdAt',
          'status','createdAtServer'
        ])
        && request.resource.data.keys().hasAll([
          'ref','type','userName','mobile','email','code','amount','problem',
          'problemValue','imageName','imageThumb','createdAt','status','createdAtServer'
        ])
        && request.resource.data.ref is string && request.resource.data.ref.size() <= 80
        && request.resource.data.type in ['Deposit','Withdrawal','Email Verification']
        && request.resource.data.userName is string && request.resource.data.userName.size() <= 200
        && request.resource.data.mobile is string && request.resource.data.mobile.size() <= 40
        && request.resource.data.email is string && request.resource.data.email.size() <= 254
        && request.resource.data.code is string && request.resource.data.code.size() <= 200
        && request.resource.data.amount is string && request.resource.data.amount.size() <= 40
        && request.resource.data.problem is string && request.resource.data.problem.size() <= 200
        && request.resource.data.problemValue is string && request.resource.data.problemValue.size() <= 100
        && (!('verifyEmail' in request.resource.data) || (request.resource.data.verifyEmail is string && request.resource.data.verifyEmail.size() <= 254))
        && request.resource.data.imageName is string && request.resource.data.imageName.size() <= 255
        && request.resource.data.imageThumb is string && request.resource.data.imageThumb.size() <= 700000
        && request.resource.data.createdAt is string && request.resource.data.createdAt.size() <= 40
        && request.resource.data.createdAtServer == request.time
        && request.resource.data.status == 'new';
      allow read: if isAdmin();
      allow update: if isAdmin()
        && request.resource.data.diff(resource.data).affectedKeys().hasOnly(['status'])
        && request.resource.data.status in ['new','in-progress','resolved'];
      allow delete: if false;
    }
    match /projects/crorebet/settings/liveChat {
      allow read: if true;
      allow create, update: if isAdmin()
        && request.resource.data.keys().hasOnly(['url','updatedAt'])
        && request.resource.data.url is string
        && request.resource.data.url.size() <= 2048
        && request.resource.data.url.matches('https://.+')
        && request.resource.data.updatedAt == request.time;
      allow delete: if false;
    }
  }
}
```
