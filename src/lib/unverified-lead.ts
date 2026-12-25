/**
 * Backup path for leads whose OTP could not be issued because the OTP store
 * (Redis) is down. The verified-lead store lives in that same Redis, so it is
 * no help here: send the details straight to the team by email and to the
 * Google Sheet, clearly marked as unverified.
 */
import type { LeadPayload } from './otp-store';

const SOURCE = 'website (UNVERIFIED - code could not be sent)';
const TIMEOUT_MS = 8000;

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

async function emailUnverifiedLead(lead: LeadPayload): Promise<boolean> {
  const resendKey = process.env.RESEND_API_KEY;
  if (!resendKey) return false;

  const rows: [string, string][] = [
    ['Name', lead.name],
    ['Clinic / Hospital', lead.clinic],
    ['Phone (NOT verified)', lead.phone],
    ['Email', lead.email],
    ['State', lead.state],
    ['Country', lead.country],
    ['WhatsApp marketing opt-in', lead.whatsappOptIn ? 'Yes' : 'No'],
  ];

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${resendKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: 'Engageo <noreply@engageoagency.com>',
      to: [process.env.CONTACT_FORM_TO || 'engageoagency@gmail.com'],
      reply_to: lead.email,
      subject: `UNVERIFIED lead, code not sent — ${lead.name} (${lead.clinic})`,
      html: `
        <h2>Unverified lead: the website could not send a code</h2>
        <p>The OTP database (Redis) is failing, so this person could not verify. Please follow up manually and check the database.</p>
        <table>${rows
          .map(([k, v]) => `<tr><td><strong>${k}</strong></td><td>${escapeHtml(v)}</td></tr>`)
          .join('')}</table>
      `,
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`Resend responded ${res.status}`);
  return true;
}

async function appendUnverifiedLeadToSheet(lead: LeadPayload): Promise<boolean> {
  const url = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (!url) return false;

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: lead.name,
      clinic: lead.clinic,
      phone: lead.phone,
      email: lead.email,
      state: lead.state,
      country: lead.country,
      callSid: '',
      source: SOURCE,
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`Google Sheet webhook responded ${res.status}`);
  return true;
}

/** Never throws. Resolves true only if at least one destination accepted the lead. */
export async function captureUnverifiedLead(lead: LeadPayload): Promise<boolean> {
  const results = await Promise.allSettled([
    emailUnverifiedLead(lead),
    appendUnverifiedLeadToSheet(lead),
  ]);
  for (const r of results) {
    if (r.status === 'rejected') console.error('[unverified-lead] Delivery failed:', r.reason);
  }
  return results.some((r) => r.status === 'fulfilled' && r.value);
}
