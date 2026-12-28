/**
 * Contact section configuration.
 *
 * - Availability status (editable).
 * - Contact card definitions.
 * - Form field constraints.
 * - Email delivery mode.
 */

export const contactContent = {
  eyebrow: "LET'S CONNECT",
  title: 'Have a Project or Opportunity in Mind?',
  description:
    "I'm always interested in connecting with people in technology, exploring new opportunities, learning from others and building meaningful solutions. Whether you have an internship opportunity, collaboration idea or simply want to connect, feel free to reach out.",
  ctaStatement: "Let's Build Something Meaningful Together.",
};

/**
 * Availability status — edit this single string to update the pill.
 * Set to null to hide the availability indicator entirely.
 */
export const availability = {
  label: 'Open to Internship Opportunities',
  // Optional secondary detail — leave null to hide.
  detail: null,
};

/**
 * Contact cards. Each card becomes a ContactCard.
 * `action`:
 *   - { type: 'link', href, label, external } → <a> button
 *   - { type: 'mailto', to, label } → mailto: button
 *   - { type: 'none' } → no button (informational card)
 */
export const contactCards = [
  {
    id: 'email',
    icon: 'Mail',
    label: 'Email',
    value: 'thijienchikot501@gmail.com',
    action: {
      type: 'mailto',
      to: 'thijienchikot501@gmail.com',
      label: 'Send Email',
    },
    copyable: true,
  },
  {
    id: 'github',
    icon: 'Github',
    label: 'GitHub',
    value: 'github.com/thijienchikot501',
    action: {
      type: 'link',
      href: 'https://github.com/thijienchikot501',
      label: 'View GitHub',
      external: true,
    },
  },
  {
    id: 'linkedin',
    icon: 'Linkedin',
    label: 'LinkedIn',
    value: 'linkedin.com/in/khabliechikot',
    action: {
      type: 'link',
      href: 'https://www.linkedin.com/in/khabliechikot/',
      label: 'Connect on LinkedIn',
      external: true,
    },
  },
  {
    id: 'location',
    icon: 'MapPin',
    label: 'Location',
    value: 'Kenya',
    action: { type: 'none' },
  },
];

/**
 * Form field configuration — validation bounds are enforced in ContactForm.
 */
export const formFields = {
  name: { min: 2, max: 80 },
  email: { max: 120 },
  subject: { min: 3, max: 120 },
  message: { min: 10, max: 1000 },
};

/**
 * Email delivery configuration.
 *
 * mode:
 *   'mailto'   — opens the visitor's email client with the message prefilled.
 *                No env vars required. Works out of the box. Honest — no fake
 *                success message is shown.
 *
 *   'emailjs'  — uses EmailJS (https://www.emailjs.com/) to deliver via their
 *                REST API. Requires 3 env vars in .env.local:
 *                  VITE_EMAILJS_SERVICE_ID
 *                  VITE_EMAILJS_TEMPLATE_ID
 *                  VITE_EMAILJS_PUBLIC_KEY
 *                and `npm install @emailjs/browser`. When env vars are missing,
 *                the form falls back to 'mailto' automatically.
 *
 *   'disabled' — submit button is disabled with a notice. Use this if you
 *                want to force visitors to use the email card instead.
 */
/**
 * Delivery modes:
 *   'api'      → POST to Laravel backend (recommended — Phase 3)
 *   'mailto'   → opens visitor's email client
 *   'emailjs'  → EmailJS (legacy — Phase 8 option)
 *   'disabled' → form disabled
 *
 * Falls back to 'mailto' if the API URL is missing from env vars.
 */
export const delivery = {
  mode: 'api',
  api: {
    url: import.meta.env.VITE_API_URL ?? '',
    endpoint: `${import.meta.env.VITE_API_URL ?? ''}/api/contact`,
  },
  mailto: {
    to: 'supaxphili@gmail.com',
  },
  emailjs: {
    serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID ?? '',
    templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID ?? '',
    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY ?? '',
  },
};

/**
 * Determine the effective delivery mode at runtime.
 * If mode is 'emailjs' but the env vars aren't set, fall back to 'mailto'
 * so the form stays usable.
 */
export function getEffectiveDeliveryMode() {
  if (delivery.mode === 'disabled') return 'disabled';

  if (delivery.mode === 'api') {
    if (delivery.api.url) return 'api';
    // No API URL configured — fall back to mailto
    return 'mailto';
  }

  if (delivery.mode === 'emailjs') {
    const { serviceId, templateId, publicKey } = delivery.emailjs;
    if (serviceId && templateId && publicKey) return 'emailjs';
    return 'mailto';
  }

  return 'mailto';
}