/**
 * Google Apps Script for property-owner leads from sandanehomes.com
 * (called by src/utils/ownerLeads.js, next to the FormSubmit enquiry email):
 *
 * 1. Sends the owner a thank-you email from the Google account that deploys this script.
 * 2. If the script is attached to a Google Sheet, also adds the lead as a row.
 *
 * Setup (one time):
 * 1. Sign in to Google as residences@sandanehomes.com: the thank-you email is sent from
 *    the account that deploys the script.
 * 2. Go to script.google.com → New project (or, to also keep a sheet of leads, open a
 *    Google Sheet → Extensions → Apps Script). Paste this file and save.
 * 3. Deploy → New deployment → type "Web app":
 *      Execute as: Me    Who has access: Anyone
 *    Approve the permissions Google asks for (send email as you; the sheet, if attached).
 * 4. Copy the web app URL (it ends in /exec).
 * 5. In Vercel → Project → Settings → Environment Variables, add
 *      VITE_OWNER_LEAD_WEBHOOK = <that URL>
 *    then redeploy the site.
 *
 * Abuse protection: the web app is public, so the email text is fixed here (nothing from the
 * form goes into it), one address gets at most one thank-you every 6 hours, and the script stops
 * after DAILY_LIMIT emails a day.
 */

var THANK_YOU_SUBJECT = 'Thank you for your enquiry – Residences by Sandane Homes';
var THANK_YOU_BODY =
  'Thank you for submitting your enquiry to Residences by Sandane Homes. We\'ve received your property details.\n\n' +
  'Warm regards,\n' +
  'Sidhant Kapoor\n' +
  'Founder, Residences by Sandane Homes\n' +
  'residences@sandanehomes.com | +91 97117 22273';
var SENDER_NAME = 'Residences by Sandane Homes';
var REPLY_TO = 'residences@sandanehomes.com';
var DAILY_LIMIT = 50;

function doPost(e) {
  var lead = JSON.parse(e.postData.contents);
  addToSheet_(lead);
  sendThankYou_(lead._ownerEmail);
  return ContentService.createTextOutput('ok');
}

// Adds the lead as a row when the script is attached to a Google Sheet; new form fields add
// new columns automatically. Fields starting with "_" are not stored.
function addToSheet_(lead) {
  var spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  if (!spreadsheet) return;
  var sheet = spreadsheet.getSheets()[0];

  var headers = sheet.getLastRow() > 0
    ? sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0]
    : [];
  Object.keys(lead).forEach(function (key) {
    if (key.charAt(0) !== '_' && headers.indexOf(key) === -1) {
      headers.push(key);
      sheet.getRange(1, headers.length).setValue(key);
    }
  });

  sheet.appendRow(headers.map(function (key) {
    return lead[key] !== undefined ? lead[key] : '';
  }));
}

function sendThankYou_(email) {
  email = String(email || '').trim().toLowerCase();
  if (!/^[^\s@<>(),;:"]+@[^\s@<>(),;:"]+\.[a-z]{2,}$/.test(email)) return;

  var lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return;
  try {
    // One thank-you per address every 6 hours.
    var cache = CacheService.getScriptCache();
    var seenKey = 'sent:' + email;
    if (cache.get(seenKey)) return;

    // At most DAILY_LIMIT thank-yous a day, whatever happens.
    var props = PropertiesService.getScriptProperties();
    var today = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM-dd');
    var countKey = 'count:' + today;
    var count = Number(props.getProperty(countKey) || 0);
    if (count >= DAILY_LIMIT) return;

    MailApp.sendEmail({
      to: email,
      subject: THANK_YOU_SUBJECT,
      body: THANK_YOU_BODY,
      name: SENDER_NAME,
      replyTo: REPLY_TO,
    });
    props.setProperty(countKey, String(count + 1));
    cache.put(seenKey, '1', 21600); // 6 hours, the longest CacheService keeps a value
  } finally {
    lock.releaseLock();
  }
}
