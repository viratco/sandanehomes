/**
 * Google Apps Script for property-owner leads from sandanehomes.com
 * (called by src/utils/ownerLeads.js, next to the FormSubmit enquiry email):
 *
 * 1. Adds every lead as a row to the "Owner leads – Residences by Sandane Homes" Google Sheet
 *    in residences@sandanehomes.com's Drive (LEADS_SHEET_ID, tab "Leads").
 * 2. Sends the owner a thank-you email from the account that deploys the script, when they
 *    gave an email address.
 *
 * Setup (one time), signed in to Google as residences@sandanehomes.com:
 * 1. script.google.com → the "owners reply script" project (or New project). Paste this file
 *    and save.
 * 2. First deployment: Deploy → New deployment → type "Web app",
 *      Execute as: Me    Who has access: Anyone
 *    Updating it: Deploy → Manage deployments → edit (pencil) → Version: New version → Deploy.
 *    The /exec URL stays the same. Approve the permissions Google asks for (send email as
 *    you; edit your spreadsheets).
 * 3. The site already posts to the deployed /exec URL (src/utils/ownerLeads.js).
 *
 * Abuse protection: the web app is public, so the email text is fixed here (nothing from the
 * form goes into it), one address gets at most one thank-you every 6 hours, and the script stops
 * after DAILY_LIMIT emails a day.
 */

var LEADS_SHEET_ID = '1HsJAcNvqigqyqbE38N4-U_EAWcgTSBzN54ag1McMSqQ';
var LEADS_TAB = 'Leads';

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
  // Each step runs even if the other fails, and a failure is logged in Executions.
  try { addToSheet_(lead); } catch (err) { console.error('Sheet: ' + err); }
  try { sendThankYou_(lead._ownerEmail); } catch (err) { console.error('Email: ' + err); }
  return ContentService.createTextOutput('ok');
}

// The three owner forms label the same thing differently; each column collects the labels
// listed for it. Anything else the form sent goes to "Other details".
var COLUMNS = [
  ['Owner name', ['Owner Full Name', 'Owner Name', 'Owner/Developer Name']],
  ['Phone / WhatsApp', ['Contact Number / WhatsApp', 'Phone / WhatsApp']],
  ['Email', ['_ownerEmail', 'Email Address', 'Email']],
  ['City', ['City']],
  ['Locality / Society', ['Locality / Society', 'Locality / Sector', 'Society', 'Locality']],
  ['Property type', ['Apartment Type', 'BHK Config', 'Asset Category']],
  ['Total units', ['Total Units']],
  ['Furnishing', ['Furnishing Status']],
  ['Preferred model', ['Preferred Model']],
  ['Notes', ['Additional Notes', 'Notes']],
];
var FORM_NAMES = [
  ['New Partner Application', 'Partner application'],
  ['New Apartment Partner Inquiry', 'Gurugram home owners'],
  ['New Building Master Lease Proposal', 'Gurugram building owners'],
];
var NOT_STORED = ['_subject', '_ownerEmail', 'Page', 'Submission Timestamp', 'Company Decision Policy Acknowledged'];

function addToSheet_(lead) {
  var sheet = SpreadsheetApp.openById(LEADS_SHEET_ID).getSheetByName(LEADS_TAB);
  var used = {};
  var EMPTY = ['', 'Not provided', 'Not specified', 'None'];
  // All values present for a column's labels, without repeats, joined with ", ".
  var pick = function (labels) {
    var values = [];
    labels.forEach(function (label) {
      used[label] = true;
      var value = lead[label] === undefined ? '' : String(lead[label]).trim();
      if (EMPTY.indexOf(value) === -1 && values.indexOf(value) === -1) values.push(value);
    });
    return values.join(', ');
  };

  var subject = String(lead._subject || '');
  var form = '';
  FORM_NAMES.forEach(function (f) { if (!form && subject.indexOf(f[0]) === 0) form = f[1]; });
  var page = String(lead.Page || '');

  var row = [new Date(), form || subject, page];
  COLUMNS.forEach(function (c) { row.push(pick(c[1])); });
  // The Gurugram forms don't ask for a city.
  if (!row[6] && /gurugram/i.test(page)) row[6] = 'Gurugram';

  var other = Object.keys(lead).filter(function (key) {
    return !used[key] && NOT_STORED.indexOf(key) === -1 && key.charAt(0) !== '_';
  }).map(function (key) { return key + ': ' + lead[key]; });
  row.push(other.join('\n'));

  // Text, so phone numbers like +91 98110 12345 aren't read as numbers or formulas.
  sheet.appendRow(row.map(function (v, i) {
    if (i === 0) return v;
    var text = String(v);
    return /^[=+\-@]/.test(text) ? "'" + text : text;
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
