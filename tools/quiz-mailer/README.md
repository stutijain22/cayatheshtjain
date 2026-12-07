# Quiz mailer (Google Apps Script)

Sends each quiz taker their result email **from tradewithyathesht@gmail.com**, and sends you a lead email.
Free (Gmail allows about 100 emails a day). One-time setup, about 5 minutes.

## Setup

1. Sign in to Google as **tradewithyathesht@gmail.com** and open https://script.google.com
2. Click **New project**. Name it "Quiz mailer".
3. Delete what is in `Code.gs` and paste the whole of `tools/quiz-mailer/Code.gs` from this project.
4. At the top of the code, set `SITE_URL` to your live website address, e.g. `https://www.yourdomain.com`
   (until you do, the email simply has no website links).
5. Click **Save**, then **Deploy → New deployment**.
   - Type: **Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
6. Click **Deploy** and approve the permissions (Google asks to "send email as you"; choose your account,
   then *Advanced → Go to Quiz mailer* if it warns that the app is unverified, which is normal for your own script).
7. Copy the **Web app URL** (it ends in `/exec`).
8. Paste it into `src/components/quiz/QuizEngine.jsx` as `QUIZ_MAILER_URL` (or send it to Claude to do it).

## Changing the email later

Edit `Code.gs` here, paste it into the Apps Script editor again, then **Deploy → Manage deployments →
Edit (pencil) → Version: New version → Deploy**. The URL stays the same.
