// Every form on the site emails its enquiry through Web3Forms (https://web3forms.com).
// We used FormSubmit until 1 Jan 2027, when its domain (formsubmit.co) was suspended by its
// registrar and every form started failing. To move to another service, change only this file.
//
// WEB3FORMS_KEY is the access key from the Web3Forms account of residences@sandanehomes.com, where
// every enquiry now arrives. It only allows sending TO that
// inbox, so it is safe in the page's code (Web3Forms says so too).
export const WEB3FORMS_KEY = 'ca7b4938-f840-4683-bab8-38d52425db78';
const ENDPOINT = 'https://api.web3forms.com/submit';

// `fields` may still use FormSubmit's names: _subject, _replyto and _honey are translated, and
// _template / _captcha are dropped. Everything else arrives as a labelled row in the email.
// Resolves true only when Web3Forms confirms the email was accepted.
export async function sendForm(fields) {
  const { _subject, _replyto, _honey, _template, _captcha, ...rest } = fields || {};
  if (_honey) return true; // bots fill the hidden field: pretend it worked, send nothing
  // Web3Forms treats a field called "email" as the reply-to address, so only pass real addresses.
  if ('email' in rest && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(rest.email))) {
    rest.Email = rest.email;
    delete rest.email;
  }
  if (!WEB3FORMS_KEY) throw new Error('Web3Forms access key is not set in src/utils/sendForm.js');
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: WEB3FORMS_KEY,
      subject: _subject || 'New enquiry from sandanehomes.com',
      from_name: 'Sandane Homes website',
      ...(_replyto && { replyto: _replyto }),
      ...rest,
    }),
  });
  const data = await res.json().catch(() => ({}));
  return res.ok && (data.success === true || data.success === 'true');
}
