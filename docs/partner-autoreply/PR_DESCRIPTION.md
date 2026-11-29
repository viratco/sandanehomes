# Partner forms: thank-you email to owners

Branch: `partner-autoreply`. Not on main.

## Why not FormSubmit's auto-response
FormSubmit's documentation says the auto-response is not sent for forms that submit through AJAX or with reCAPTCHA disabled. All partner forms submit through AJAX with `_captcha: false`. Two live tests confirmed it: the enquiry emails arrived, the auto-responses never did. Switching to a normal POST would send owners to FormSubmit's CAPTCHA page and lose the delivery check, so, as the owner chose, the thank-you is sent from our own Google account instead.

## How it works now
- `src/utils/ownerLeads.js`: every owner lead is still sent to FormSubmit **exactly as before** (same endpoint, same `_subject`, same field labels, `_template: table`). It is also posted to the Apps Script web app in `VITE_OWNER_LEAD_WEBHOOK`, with the owner's email as `_ownerEmail`.
- `scripts/owner-leads-sheet.gs`: the Apps Script sends the thank-you email from the account that deploys it, with reply-to residences@sandanehomes.com. If the script is attached to a Google Sheet, it also adds a row, as before.
  - Abuse protection: the text is fixed in the script (nothing from the form goes into it), one thank-you per address every 6 hours, and at most 50 a day.
- Email text:
  > Thank you for submitting your enquiry to Residences by Sandane Homes. We've received your property details.
  >
  > Warm regards,
  > Sidhant Kapoor
  > Founder, Residences by Sandane Homes
  > residences@sandanehomes.com | +91 97117 22273
- On-page thank-you after a successful submit, on all three forms: "Thank you for submitting your enquiry. We've received your property details." (no `alert()`).
- The partner application form's email input now has `name="email"`. Its visible label is unchanged, and it stays optional.
- The two Gurugram owner forms get a new optional "Email Address (Optional)" field (they had none). It fills the existing "Email" row in their enquiry email, which used to always say "Not provided".
- The Gurugram home owners button now says "GET LEASE PROPOSAL" instead of "GET GUARANTEED LEASE PROPOSAL".

## Partner forms (all send through `submitOwnerLead`)
| Form | Pages | Email field | Thank-you email |
|---|---|---|---|
| `PartnerApplicationForm` | /partner-with-us, /partner, /partner/apply, /partner-form, /property-partner, /partner/building-owners, /partner/greater-noida-building-owners (and their /partner-with-us/… aliases) | Yes, optional | Yes, when filled |
| `GurugramHomeOwnersPartner` | /partner/gurugram-home-owners | Yes, optional (new) | Yes, when filled |
| `GurugramBuildingOwnersPartner` | /partner/gurugram-building-owners | Yes, optional (new) | Yes, when filled |

## Also fixed
`/partner/gurugram-home-owners`: the page went blank right after a successful submit. The success screen used the `FaCircleCheck` icon, which was never imported. The enquiry was still delivered. This is live on main today.

## Tests
On a local build, with "test" names, sent to the business inbox:
| Test | Enquiry email | Notes |
|---|---|---|
| /partner-with-us | Arrived: "New Partner Application: Test Autoreply Check - 3 BHK (Luxury Family Suite) in Gurugram"; labels Owner Full Name, Contact Number / WhatsApp, Email Address, City, Locality / Society, Apartment Type, Furnishing Status, Preferred Model, Additional Notes unchanged | Sent with the first version (FormSubmit auto-response), so it also had an extra `email` row. The final version sends FormSubmit the original fields only. |
| /partner/apply | Arrived, same format | FormSubmit auto-response not sent (see above) |
| /partner/gurugram-home-owners | Arrived: "New Apartment Partner Inquiry: Test Autoreply Check 3 (3BHK) in TEST - please ignore" | Page then went blank (the bug fixed here) |
| /partner/gurugram-building-owners (final version, new email field filled) | Arrived: "New Building Master Lease Proposal: Test Autoreply Check 4 (15-30 Units) in Gurugram"; the "Email" row shows the address; no extra rows | On-page thank-you shown |

Final version, checked without sending more enquiries:
- A unit check of `submitOwnerLead` with stubbed fetch: FormSubmit receives exactly `_captcha, _template, _subject`, the form fields, `Page` and `Submission Timestamp` (the same as main), and the webhook additionally receives `_ownerEmail`.
- A unit check of the Apps Script with stubbed Google services: it emails a valid address once, skips a repeat, an empty value, "Not provided" and an invalid address, and stops at 50 a day.
- `npm run build` passes.

**The end-to-end thank-you email can only be tested after the Apps Script is deployed and `VITE_OWNER_LEAD_WEBHOOK` is set.**

## Setup (owner)
1. Sign in to Google as residences@sandanehomes.com. Go to script.google.com → New project, paste `scripts/owner-leads-sheet.gs`, and save.
2. Deploy → New deployment → Web app: Execute as **Me**, Who has access **Anyone**. Approve the permissions Google asks for.
3. Copy the `/exec` URL. In Vercel → Settings → Environment Variables, add `VITE_OWNER_LEAD_WEBHOOK` with that URL, then redeploy.
4. Submit the partner form once with a test name and your own email. You should get the thank-you, and the enquiry email should look as before.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
