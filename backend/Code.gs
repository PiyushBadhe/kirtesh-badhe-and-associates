/**
 * Appointment booking backend for Kirtesh Badhe & Associates.
 * Runs on Google Apps Script, bound to a Google Sheet owned by the firm. It:
 *   1. records every booking as a row in the "Appointments" sheet,
 *   2. blocks double bookings (checked inside a lock),
 *   3. adds the appointment to the firm's Google Calendar,
 *   4. emails a confirmation to the client and a notification to the firm.
 * Setup steps are in backend/README.md.
 */
var CONFIG = {
  FIRM_NAME: 'Kirtesh Badhe & Associates',
  FIRM_EMAIL: 'kirteshbadhetax.con@gmail.com',
  FIRM_PHONE: '+91 9552271268',
  FIRM_LOCATION: 'Pune, Maharashtra - 411001',
  SHEET_NAME: 'Appointments',
  // TODO_CONTENT: keep these identical to src/data/booking.ts (0 = Sunday ... 6 = Saturday).
  WORKING_DAYS: [1, 2, 3, 4, 5],
  SLOTS: ['10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00'],
  SLOT_MINUTES: 60,
  DAYS_AHEAD: 60
};

var HEADERS = ['Booked at', 'Date', 'Time', 'Name', 'Email', 'Phone', 'Service', 'Notes', 'Status'];

/** Run once from the editor: creates the sheet and triggers the permission prompts. */
function setup() {
  getSheet_();
  CalendarApp.getDefaultCalendar();
  MailApp.getRemainingDailyQuota();
}

function doGet(e) {
  var p = (e && e.parameter) || {};
  if (p.action === 'slots' && /^\d{4}-\d{2}-\d{2}$/.test(p.date || '')) {
    return json_({ ok: true, booked: bookedSlots_(p.date) });
  }
  return json_({ ok: true, service: CONFIG.FIRM_NAME + ' booking' });
}

function doPost(e) {
  var data;
  try {
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    return json_({ ok: false, error: 'bad_request' });
  }
  if (data.action !== 'book') return json_({ ok: false, error: 'bad_request' });
  if (data.website) return json_({ ok: true }); // honeypot filled: silently ignore bots

  var clean = validate_(data);
  if (clean.error) return json_({ ok: false, error: clean.error });

  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    if (bookedSlots_(clean.date).indexOf(clean.time) !== -1) {
      return json_({ ok: false, error: 'slot_taken' });
    }
    var sheet = getSheet_();
    var row = sheet.getLastRow() + 1;
    sheet.getRange(row, 1, 1, HEADERS.length).setValues([[
      new Date(), clean.date, clean.time, clean.name, clean.email, clean.phone, clean.service, clean.notes, 'Booked'
    ]]);
    SpreadsheetApp.flush();
  } finally {
    lock.releaseLock();
  }

  var start = toDate_(clean.date, clean.time);
  var end = new Date(start.getTime() + CONFIG.SLOT_MINUTES * 60000);
  try {
    CalendarApp.getDefaultCalendar().createEvent(
      'Appointment: ' + clean.name + ' (' + clean.service + ')', start, end,
      { description: 'Email: ' + clean.email + '\nPhone: ' + clean.phone + '\nNotes: ' + clean.notes }
    );
  } catch (err) { /* the booking is already recorded; the calendar entry is a bonus */ }

  try { sendClientEmail_(clean, start); } catch (err) { /* recorded; firm email below still goes out */ }
  try { sendFirmEmail_(clean, start); } catch (err) { /* recorded in the sheet */ }
  return json_({ ok: true });
}

function validate_(d) {
  var out = {
    date: String(d.date || ''), time: String(d.time || ''),
    name: String(d.name || '').trim().slice(0, 100), email: String(d.email || '').trim().slice(0, 120),
    phone: String(d.phone || '').trim().slice(0, 25), service: String(d.service || '').trim().slice(0, 120),
    notes: String(d.notes || '').trim().slice(0, 800)
  };
  if (!out.name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(out.email) || !/^[+()\-\s\d]{7,20}$/.test(out.phone) || !out.service) {
    return { error: 'invalid_details' };
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(out.date) || CONFIG.SLOTS.indexOf(out.time) === -1) return { error: 'invalid_slot' };
  var day = toDate_(out.date, '00:00');
  var today = toDate_(Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd'), '00:00');
  var days = Math.round((day.getTime() - today.getTime()) / 86400000);
  if (days < 1 || days > CONFIG.DAYS_AHEAD || CONFIG.WORKING_DAYS.indexOf(day.getDay()) === -1) return { error: 'invalid_slot' };
  return out;
}

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(CONFIG.SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(CONFIG.SHEET_NAME);
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold');
    sheet.setFrozenRows(1);
    sheet.getRange('B:C').setNumberFormat('@'); // keep date and time as plain text
    sheet.getRange('F:F').setNumberFormat('@');
  }
  return sheet;
}

function bookedSlots_(date) {
  var sheet = getSheet_();
  var last = sheet.getLastRow();
  if (last < 2) return [];
  var rows = sheet.getRange(2, 2, last - 1, 8).getValues(); // columns B..I
  var taken = [];
  rows.forEach(function (r) {
    var d = r[0] instanceof Date ? Utilities.formatDate(r[0], Session.getScriptTimeZone(), 'yyyy-MM-dd') : String(r[0]);
    var t = r[1] instanceof Date ? Utilities.formatDate(r[1], Session.getScriptTimeZone(), 'HH:mm') : String(r[1]);
    if (d === date && String(r[7]) === 'Booked') taken.push(t);
  });
  return taken;
}

function toDate_(date, time) {
  var d = date.split('-'), t = time.split(':');
  return new Date(Number(d[0]), Number(d[1]) - 1, Number(d[2]), Number(t[0]), Number(t[1]));
}

function pretty_(start) {
  var tz = Session.getScriptTimeZone();
  return {
    date: Utilities.formatDate(start, tz, 'EEEE, d MMMM yyyy'),
    time: Utilities.formatDate(start, tz, 'h:mm a') + ' IST'
  };
}

function esc_(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function sendClientEmail_(c, start) {
  var w = pretty_(start);
  var subject = 'Appointment confirmed: ' + w.date + ' at ' + w.time + ' | ' + CONFIG.FIRM_NAME;
  var text = 'Dear ' + c.name + ',\n\n' +
    'Thank you for booking an appointment with ' + CONFIG.FIRM_NAME + '. Your appointment is confirmed.\n\n' +
    'Date: ' + w.date + '\nTime: ' + w.time + '\nRegarding: ' + c.service + '\nLocation: ' + CONFIG.FIRM_LOCATION + '\n\n' +
    'Need to change the time or cancel? Reply to this email or call us on ' + CONFIG.FIRM_PHONE + '.\n\n' +
    'Warm regards,\n' + CONFIG.FIRM_NAME + '\nAccuracy, Compliance, Growth';
  var html = '<div style="font-family:Arial,sans-serif;color:#002015;max-width:560px">' +
    '<h2 style="font-family:Georgia,serif;font-weight:normal;margin:0 0 12px">Your appointment is confirmed</h2>' +
    '<p>Dear ' + esc_(c.name) + ',</p>' +
    '<p>Thank you for booking an appointment with <strong>' + esc_(CONFIG.FIRM_NAME) + '</strong>.</p>' +
    '<table style="border-collapse:collapse;margin:16px 0">' +
    row_('Date', w.date) + row_('Time', w.time) + row_('Regarding', c.service) + row_('Location', CONFIG.FIRM_LOCATION) + '</table>' +
    '<p>Need to change the time or cancel? Reply to this email or call <a href="tel:' + CONFIG.FIRM_PHONE.replace(/\s/g, '') + '">' + esc_(CONFIG.FIRM_PHONE) + '</a>.</p>' +
    '<p style="margin-top:24px">Warm regards,<br><strong>' + esc_(CONFIG.FIRM_NAME) + '</strong><br>Accuracy &bull; Compliance &bull; Growth</p></div>';
  MailApp.sendEmail({ to: c.email, subject: subject, body: text, htmlBody: html, replyTo: CONFIG.FIRM_EMAIL, name: CONFIG.FIRM_NAME });
}

function sendFirmEmail_(c, start) {
  var w = pretty_(start);
  var subject = 'New appointment: ' + c.name + ', ' + w.date + ' at ' + w.time;
  var text = 'A new appointment has been booked through the website.\n\n' +
    'Date: ' + w.date + '\nTime: ' + w.time + '\nName: ' + c.name + '\nEmail: ' + c.email + '\nPhone: ' + c.phone +
    '\nService: ' + c.service + '\nNotes: ' + (c.notes || '-') + '\n\nIt has been recorded in the Appointments sheet and your Google Calendar.';
  var html = '<div style="font-family:Arial,sans-serif;color:#002015;max-width:560px">' +
    '<h2 style="font-family:Georgia,serif;font-weight:normal;margin:0 0 12px">New appointment booked</h2>' +
    '<table style="border-collapse:collapse">' +
    row_('Date', w.date) + row_('Time', w.time) + row_('Name', c.name) + row_('Email', c.email) + row_('Phone', c.phone) +
    row_('Service', c.service) + row_('Notes', c.notes || '-') + '</table>' +
    '<p>Recorded in the Appointments sheet and your Google Calendar.</p></div>';
  MailApp.sendEmail({ to: CONFIG.FIRM_EMAIL, subject: subject, body: text, htmlBody: html, replyTo: c.email, name: CONFIG.FIRM_NAME + ' website' });
}

function row_(label, value) {
  return '<tr><td style="padding:6px 16px 6px 0;color:#084E2C"><strong>' + esc_(label) + '</strong></td><td style="padding:6px 0">' + esc_(value) + '</td></tr>';
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
