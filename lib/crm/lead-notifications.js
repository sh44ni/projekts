import { recordNotificationFailure } from '../crm-db.js';

// Both recipients are chosen server-side. The browser can never supply a destination.
export async function sendLeadEmail(submission, teamEmail) {
  const copy = process.env.LEAD_ALERT_BCC?.trim();
  const bcc = copy && copy.toLowerCase() !== teamEmail.toLowerCase() ? [copy] : undefined;
  const subject = `New project inquiry (${submission.projectType}) from ${submission.name}`
    .replace(/[\r\n]+/g, ' ');
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    signal: AbortSignal.timeout(8000),
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
      'Idempotency-Key': `projekts-lead/${submission.leadId}`,
    },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || 'Projekts Vision <notifications@projektsvision.com>',
      to: [teamEmail],
      bcc,
      reply_to: submission.email,
      subject,
      text: [
        `Name: ${submission.name}`,
        `Email: ${submission.email}`,
        submission.phone ? `Phone: ${submission.phone}` : null,
        submission.company ? `Company: ${submission.company}` : null,
        submission.businessWebsite ? `Website: ${submission.businessWebsite}` : null,
        submission.goal ? `Business goal: ${submission.goal}` : null,
        `Project type: ${submission.projectType}`,
        `Source: ${submission.source}`,
        `Page: ${submission.pagePath || '(unknown)'}`,
        `Received at: ${submission.receivedAt}`,
        '',
        submission.message || '(No additional project note provided)',
      ].filter(line => line !== null).join('\n'),
    }),
  });
  if (!response.ok) throw new Error(`Resend responded with status ${response.status}`);
  return response;
}

// A committed inquiry remains valid even if the notification provider is unavailable.
export async function notifyNewLead(submission, teamEmail, webhookUrl) {
  try {
    if (webhookUrl) {
      const response = await fetch(webhookUrl, {
        method: 'POST',
        signal: AbortSignal.timeout(8000),
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(submission),
      });
      if (!response.ok) throw new Error('Webhook delivery failed');
    } else if (process.env.RESEND_API_KEY) {
      await sendLeadEmail(submission, teamEmail);
    }
  } catch {
    recordNotificationFailure(submission.leadId);
    console.error('[lead-alert] delivery failed');
  }
}
