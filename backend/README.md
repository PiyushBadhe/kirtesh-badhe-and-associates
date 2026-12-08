# Appointment backend (Google Apps Script)

No server to run or pay for. It lives in a Google Sheet owned by the firm and does four things per booking: records it in the sheet, adds it to the firm's Google Calendar, emails the client a confirmation, and emails the firm a notification.

## One-time setup (about 10 minutes)
Use the Google account that should own the bookings (the firm's Gmail). Emails are sent from this account.

1. Go to https://sheets.new and name the sheet "Appointments".
2. Menu **Extensions > Apps Script**. Delete the sample code and paste all of `Code.gs`.
3. Click **Project Settings** (gear), tick **Show "appsscript.json" manifest file in editor**, open that file and paste `appsscript.json` from this folder (sets the time zone to India).
4. In `Code.gs`, check the `CONFIG` block at the top. `WORKING_DAYS` and `SLOTS` must match `src/data/booking.ts`.
5. Choose the `setup` function in the toolbar and click **Run**. Approve the permission prompts (Sheets, Calendar, Gmail send). This creates the sheet headers.
6. Click **Deploy > New deployment > Web app**. Set **Execute as: Me** and **Who has access: Anyone**. Click Deploy and copy the **Web app URL** (ends in `/exec`).
7. In the website project, put it in `.env` as `VITE_BOOKING_URL=<that URL>` (and in your host's environment variables), then rebuild.

## Testing
- Open the URL in a browser with `?action=slots&date=2026-12-10` added: you should see `{"ok":true,"booked":[]}`.
- Book a test appointment on the site. Check: a new row in the sheet, an event in Google Calendar, and two emails (one to the test address, one to the firm).
- Book the same slot again: the site should say the time was just taken.

## Good to know
- Gmail accounts can send about 100 emails per day through Apps Script, which is 50 bookings a day.
- After changing `Code.gs`, use **Deploy > Manage deployments > Edit > New version**; the URL stays the same.
- To cancel an appointment and free the slot, change its Status cell from `Booked` to `Cancelled` (any other word works).
- The endpoint is public by design. It rejects invalid input, ignores bots that fill the hidden field, and only accepts working days and the listed times.
