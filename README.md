# AI Fashion Lab – L10 Full Stack

**Student:** Hadar Amar  
**Date:** 23.12.2026

## קישורים פעילים

- Website: https://hadar-fashion-lab.pages.dev
- Backend API: https://hadar-fashion-api.hadar-yacoboviz.workers.dev/

## מטרת הפרויקט

בניית אתר אישי בשיטת Vibe Coding המדגים את
השילוב בין Frontend, Backend ושירותי ענן.

האתר מציג את פרויקט AI Fashion Lab ואת הרעיון
של סוכן חכם המסייע בעולם האופנה.
יכולות הסוכן הן רעיונות להמחשה, ולא מודל AI פעיל.

## ארכיטקטורת המערכת

- Frontend: HTML, CSS and JavaScript.
- Hosting: Cloudflare Pages.
- Backend: Cloudflare Worker.
- Communication: HTTP GET, Fetch API and JSON.
- Local server: Python HTTP Server.
- Temporary public access: Cloudflare Tunnel.

## כיצד המערכת עובדת?

כאשר המשתמש לוחץ על הכפתור באתר, הדפדפן שולח
בקשת HTTP לכתובת ה-Worker באמצעות fetch.
השרת מחזיר תשובת JSON הכוללת את פרטי הפרויקט
ואת זמן הבקשה, והדפדפן מציג אותה למשתמש.

כותרת CORS מאפשרת לאתר לקבל תשובה מהשרת,
למרות שמדובר בשתי כתובות אינטרנט שונות.

## Cloudflare Tunnel

כתובת המנהרה שנוצרה בתאריך 23.12.2026:

https://transcripts-songs-attached-eating.trycloudflare.com/hello.html

המנהרה מחברת בין האינטרנט לשרת המקומי בפורט 8080.
בניגוד ל-Pages ול-Worker, המנהרה תלויה בכך
שהשרת המקומי ותהליך Cloudflared ממשיכים לפעול.

הדף המקומי נפתח בהצלחה בטלפון באמצעות המנהרה.
לאחר סגירת המנהרה, הכתובת הציבורית הפסיקה לעבוד.
שני המצבים מתועדים בצילומי המסך.

## אתגרים ופתרונות

### הרשאות npm

במהלך התקנת Wrangler התקבלה שגיאת EACCES.
הבעיה נפתרה באמצעות שימוש בתיקיית Cache נפרדת,
ללא שינוי הרשאות מערכת וללא sudo.

### התחברות לענן

תהליך ההתחברות הראשון ל-Cloudflare לא הושלם בזמן.
בוצעה התחברות חוזרת באמצעות OAuth.

### DNS במנהרה

המנהרה נרשמה בהצלחה, אך כתובת ה-DNS שלה
לא נפתרה מיד. בוצעו בדיקות באמצעות curl ו-dig,
שאפשרו להבדיל בין בעיה בשרת לבין בעיית DNS.

## תובנות

- Frontend אחראי לתצוגה ולאינטראקציה עם המשתמש.
- Backend אחראי לקבלת בקשות ולהחזרת נתונים.
- אירוח בענן אינו תלוי בפעילות המחשב האישי.
- מנהרה זמנית מאפשרת חשיפה של שירות מקומי
  בלי להעביר את הקבצים עצמם לענן.
- Vibe Coding מאפשר פיתוח באמצעות שפה טבעית,
  אך עדיין מחייב בדיקות, ניתוח שגיאות והבנת הקוד.

## אבטחת מידע

אין לפרסם סיסמאות, מפתחות API או מידע אישי רגיש.
במהלך ניסוי המנהרה נחשפה רק תיקייה ייעודית
המכילה דף HTML, ולא תיקיות אישיות מהמחשב.

## צילומי מסך

### האתר בטלפון
![Mobile website](screens/01-site-mobile.png)

### תשובת JSON מהשרת
![Worker JSON](screens/02-worker-json.png)

### הכפתור עובד
![Working button](screens/03-button-working.png)

### המנהרה פעילה
![Open tunnel](screens/04-tunnel-open.png)

### המנהרה אחרי סגירה
![Closed tunnel](screens/05-tunnel-closed.png)
