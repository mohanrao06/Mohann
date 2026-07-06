import emailjs from '@emailjs/browser';

/**
 * Sends the contact form via EmailJS.
 * Credentials are read from env vars. The function will throw if missing.
 *
 * @param {object} form  { name, email, message }
 */
export async function sendContactEmail(form) {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  if (!serviceId || !templateId || !publicKey) {
    throw new Error(
      'EmailJS is not configured. Add VITE_EMAILJS_* values to your .env.local file.'
    );
  }

  return emailjs.send(
    serviceId,
    templateId,
    {
      from_name: form.name,
      reply_to: form.email,
      message: form.message,
    },
    { publicKey }
  );
}
