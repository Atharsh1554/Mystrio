/**
 * Shared form submission helper for MYSTRIO.
 * - Uses Web3Forms (fast, reliable) when VITE_WEB3FORMS_KEY is configured.
 * - Falls back to FormSubmit with a strict timeout so the UI NEVER hangs on "Submitting...".
 */

const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || '';
const RECIPIENT_EMAIL = 'mystriotechnologies@gmail.com';
const REQUEST_TIMEOUT_MS = 8500;

export async function submitMystrioForm({ subject, replyTo, fields }) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    // 1. Preferred: Web3Forms (reliable, fast, no FormSubmit timeouts)
    if (WEB3FORMS_KEY) {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject,
          from_name: fields['Full Name'] || fields['Applicant Name'] || fields['Name'] || 'MYSTRIO Visitor',
          replyto: replyTo,
          ...fields,
        }),
        signal: controller.signal,
      });

      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        return { ok: true, message: 'Message delivered successfully!' };
      }
      return {
        ok: false,
        message: data.message || 'Could not deliver message right now. Please use the direct email or WhatsApp option below.',
      };
    }

    // 2. Fallback: FormSubmit via FormData (avoids CORS preflight stalls)
    const formData = new FormData();
    formData.append('_subject', subject);
    if (replyTo) formData.append('_replyto', replyTo);
    formData.append('_captcha', 'false');
    formData.append('_template', 'table');
    Object.entries(fields).forEach(([k, v]) => {
      formData.append(k, v ?? 'N/A');
    });

    const res = await fetch(`https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: formData,
      signal: controller.signal,
    });

    const data = await res.json().catch(() => ({}));
    if (res.ok && (data.success === 'true' || data.success === true)) {
      return { ok: true, message: 'Message delivered successfully!' };
    }

    return {
      ok: false,
      message:
        data.message ||
        'The mail relay did not accept this submission. You can send it directly via Email or WhatsApp below.',
    };
  } catch (err) {
    if (err.name === 'AbortError') {
      return {
        ok: false,
        timedOut: true,
        message:
          'The mail server timed out (FormSubmit is currently slow or unreachable). Send your message instantly using Email or WhatsApp below.',
      };
    }
    return {
      ok: false,
      message:
        'Could not connect to the mail service. Send your message directly via Email or WhatsApp below.',
    };
  } finally {
    clearTimeout(timeoutId);
  }
}

export function buildWhatsAppLink(text) {
  return `https://wa.me/917339174356?text=${encodeURIComponent(text)}`;
}
